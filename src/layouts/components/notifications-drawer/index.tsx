'use client';

import type { IconButtonProps } from '@mui/material/IconButton';

import { mutate } from 'swr';
import { Howl } from 'howler';
import { m } from 'framer-motion';
import { useMemo, useState, useEffect, useCallback } from 'react';

import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Badge from '@mui/material/Badge';
import Drawer from '@mui/material/Drawer';
import Button from '@mui/material/Button';
import SvgIcon from '@mui/material/SvgIcon';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';

import useEcho from 'src/hooks/use-echo';
import { useBoolean } from 'src/hooks/use-boolean';

import axios, { endpoints } from 'src/utils/axios-old';

import { Label } from 'src/components/label';
import { Iconify } from 'src/components/iconify';
import { varHover } from 'src/components/animate';
import { Scrollbar } from 'src/components/scrollbar';
import { CustomTabs } from 'src/components/custom-tabs';

import { useAuthContext } from 'src/auth/hooks';

import { NotificationItem } from './notification-item';

import type { NotificationItemProps } from './notification-item';

// ----------------------------------------------------------------------
export type NotificationsDrawerProps = IconButtonProps & {
  data?: NotificationItemProps[];
};

function Header({
  totalUnRead,
  onMarkAllAsRead,
}: {
  totalUnRead: number;
  onMarkAllAsRead: () => void;
}) {
  return (
    <Stack direction="row" alignItems="center" sx={{ py: 2, pl: 2.5, pr: 1, minHeight: 68 }}>
      <Typography variant="h6" sx={{ flexGrow: 1 }}>
        Notifications
      </Typography>
      {!!totalUnRead && (
        <Tooltip title="Mark all as read">
          <IconButton color="primary" onClick={onMarkAllAsRead} aria-label="Mark all as read">
            <Iconify icon="eva:done-all-fill" />
          </IconButton>
        </Tooltip>
      )}
      <IconButton aria-label="Close" sx={{ display: { xs: 'inline-flex', sm: 'none' } }}>
        <Iconify icon="mingcute:close-line" />
      </IconButton>
      <IconButton aria-label="Settings">
        <Iconify icon="solar:settings-bold-duotone" />
      </IconButton>
    </Stack>
  );
}

export function NotificationsDrawer({
  data: notificationsProp = [],
  sx,
  ...other
}: NotificationsDrawerProps) {
  const drawer = useBoolean();
  const [currentTab, setCurrentTab] = useState('all');
  const { user } = useAuthContext();
  const echo = useEcho();

  // Local state for dynamic updates
  const [notifications, setNotifications] = useState<NotificationItemProps[]>(notificationsProp);

  useEffect(() => {
    if (!echo || !user) return;

    const sound = new Howl({
      src: ['assets/audio/bell.mp3'],
    });

    const channel = echo.private(`notifications.${user.id}`);

    const listener = (newNotification: NotificationItemProps) => {
      sound.play();
      console.log('Real-time event received:', newNotification);
      setNotifications((prevNotifications) => {
        // Avoid duplicates by checking if the notification already exists
        if (prevNotifications.some((n) => n.id === newNotification.id)) {
          return prevNotifications;
        }
        return [newNotification, ...prevNotifications];
      });
      mutate(
        endpoints.user.notifications,
        (prevData: { notifications: NotificationItemProps[] } | undefined) => {
          if (!prevData) return { notifications: [newNotification] };
          return {
            ...prevData,
            notifications: [newNotification, ...prevData.notifications],
          };
        },
        false
      );
    };

    channel.listen('.new-notification', listener);

    // eslint-disable-next-line consistent-return
    return () => {
      channel.stopListening('.new-notification', listener);
    };
  }, [echo, user]);

  useEffect(() => {
    setNotifications(notificationsProp);
  }, [notificationsProp]);

  const totalUnRead = notifications.filter((item) => item.isUnRead).length;
  const archivedCount = notifications.filter((item) => item.isUnRead === false).length;

  const TABS = [
    { value: 'all', label: 'All', count: notifications.length },
    { value: 'unread', label: 'Unread', count: totalUnRead },
    { value: 'archived', label: 'Archived', count: archivedCount },
  ];

  const handleChangeTab = useCallback((event: React.SyntheticEvent, newValue: string) => {
    setCurrentTab(newValue);
  }, []);

  const handleMarkAllAsRead = async () => {
    try {
      // Optimistically update the local state
      const updatedNotifications = notifications.map((notification) => ({
        ...notification,
        isUnRead: false,
      }));
      setNotifications(updatedNotifications);

      // Optimistically update the SWR cache
      mutate(endpoints.user.notifications, { notifications: updatedNotifications }, false);

      // Call the API to mark all notifications as read
      await axios.patch(endpoints.user.markAllNotificationsAsRead);
    } catch (error) {
      console.error('Failed to mark all notifications as read:', error);

      // Roll back the optimistic updates if the API call fails
      setNotifications(notifications);
      mutate(endpoints.user.notifications, { notifications }, false);
    }
  };

  const filteredNotifications = useMemo(() => {
    switch (currentTab) {
      case 'unread':
        return notifications.filter((item) => item.isUnRead);
      case 'archived':
        return notifications.filter((item) => item.isUnRead === false);
      default:
        return notifications;
    }
  }, [currentTab, notifications]);

  const renderList = (
    <Scrollbar>
      <Box component="ul">
        {filteredNotifications.length > 0 ? (
          filteredNotifications.map((notification) => (
            <Box component="li" key={notification.id} sx={{ display: 'flex' }}>
              <NotificationItem notification={notification} />
            </Box>
          ))
        ) : (
          <Typography variant="body2" sx={{ textAlign: 'center', p: 2 }}>
            No notifications to display.
          </Typography>
        )}
      </Box>
    </Scrollbar>
  );

  return (
    <>
      <IconButton
        component={m.button}
        whileTap="tap"
        whileHover="hover"
        variants={varHover(1.05)}
        onClick={drawer.onTrue}
        sx={sx}
        {...other}
      >
        <Badge badgeContent={totalUnRead} color="error">
          <SvgIcon>
            {/* Notification Icon */}
            <path
              fill="currentColor"
              d="M18.75 9v.704c0 .845.24 1.671.692 2.374l1.108 1.723c1.011 1.574.239 3.713-1.52 4.21a25.794 25.794 0 0 1-14.06 0c-1.759-.497-2.531-2.636-1.52-4.21l1.108-1.723a4.393 4.393 0 0 0 .693-2.374V9c0-3.866 3.022-7 6.749-7s6.75 3.134 6.75 7"
              opacity="0.5"
            />
            <path
              fill="currentColor"
              d="M12.75 6a.75.75 0 0 0-1.5 0v4a.75.75 0 0 0 1.5 0zM7.243 18.545a5.002 5.002 0 0 0 9.513 0c-3.145.59-6.367.59-9.513 0"
            />
          </SvgIcon>
        </Badge>
      </IconButton>

      <Drawer
        open={drawer.value}
        onClose={drawer.onFalse}
        anchor="right"
        slotProps={{ backdrop: { invisible: true } }}
        PaperProps={{ sx: { width: 1, maxWidth: 420 } }}
      >
        <Header totalUnRead={totalUnRead} onMarkAllAsRead={handleMarkAllAsRead} />
        <CustomTabs variant="fullWidth" value={currentTab} onChange={handleChangeTab}>
          {TABS.map((tab) => (
            <Tab
              key={tab.value}
              iconPosition="end"
              value={tab.value}
              label={tab.label}
              icon={
                <Label
                  variant={
                    ((tab.value === 'all' || tab.value === currentTab) && 'filled') || 'soft'
                  }
                  color={
                    (tab.value === 'unread' && 'info') ||
                    (tab.value === 'archived' && 'success') ||
                    'default'
                  }
                >
                  {tab.count}
                </Label>
              }
            />
          ))}
        </CustomTabs>
        {renderList}
        <Box sx={{ p: 1 }}>
          <Button fullWidth size="large">
            View all
          </Button>
        </Box>
      </Drawer>
    </>
  );
}
