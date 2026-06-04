'use client';

import { useState, useCallback } from 'react';

import { useRouter } from 'src/routes/hooks';

import { useBoolean } from 'src/hooks/use-boolean';

import { isPasswordConfirmation, toPasswordConfirmation } from 'src/utils/handle-password-confirmation';

import {
    enableMFA,
    mfaQrCode,
    disableMFA,
    confirmMFA,
    mfaSecretKey,
    mfaRecoveryCodes,
    regenerateRecoveryCodes
} from 'src/auth/context';

export type TwoFactorQrCodeData = {
    svg?: string;
    secretKey?: string;
    secret_key?: string;
};

export type UseTwoFactorReturn = {
    qrCodeSvg: string | null;
    manualSetupKey: string | null;
    recoveryCodesList: string[];

    isEnabling: boolean;
    isDisabling: boolean;
    isLoadingQrCode: boolean;
    isLoadingRecoveryCodes: boolean;

    enable: () => Promise<void>;
    disable: () => Promise<void>;
    confirm: (code: string) => Promise<void>;
    regenerateCodes: () => Promise<void>;

    errors: string[];

    hasSetupData: boolean;

    clearError: () => void;
    clearSetupData: () => void;
    clearTwoFactorAuthData: () => void;

    fetchSetupData: () => Promise<void>;
    fetchRecoveryCodes: () => Promise<void>;
};

export const OTP_MAX_LENGTH = 6;

export function useTwoFactorAuth(): UseTwoFactorReturn {
    const [qrCodeSvg, setQrCodeSvg] = useState<string | null>(null);
    const [manualSetupKey, setManualSetupKey] = useState<string | null>(null);
    const [recoveryCodesList, setRecoveryCodesList] = useState<string[]>([]);
    const router = useRouter();

    const [errors, setErrors] = useState<string[]>([]);

    const isEnabling = useBoolean();
    const isDisabling = useBoolean();
    const isLoadingQrCode = useBoolean();
    const isLoadingRecoveryCodes = useBoolean();

    const hasSetupData =
        qrCodeSvg !== null &&
        manualSetupKey !== null;

    const clearError = useCallback(() => {
        setErrors([]);
    }, []);

    const clearSetupData = useCallback(() => {
        setQrCodeSvg(null);
        setManualSetupKey(null);
        setErrors([]);
    }, []);

    const clearTwoFactorAuthData = useCallback(() => {
        setQrCodeSvg(null);
        setManualSetupKey(null);
        setRecoveryCodesList([]);
        setErrors([]);
    }, []);

    const fetchQrCode = useCallback(async () => {
        isLoadingQrCode.onTrue();

        try {
            const data = await mfaQrCode();

            setQrCodeSvg(data?.svg);
        } catch {
            setErrors((prev) => [...prev, 'Failed to fetch QR code']);
            setQrCodeSvg(null);
        } finally {
            isLoadingQrCode.onFalse()
        }
    }, [isLoadingQrCode]);

    const fetchSetupKey = useCallback(async (): Promise<void> => {
        try {
            const data = await mfaSecretKey();

            setManualSetupKey(data?.secretKey);
        } catch {
            setErrors((prev) => [...prev, 'Failed to fetch a setup key']);
            setManualSetupKey(null);
        }
    }, []);

    const fetchRecoveryCodes = useCallback(async () => {
        isLoadingRecoveryCodes.onTrue();
        setErrors([]);

        try {
            const codes =
                await mfaRecoveryCodes();

            setRecoveryCodesList(codes ?? []);
        } catch (err) {
            setErrors((prev) => [...prev, 'Failed to fetch recovery codes']);
            if (isPasswordConfirmation(err)) { toPasswordConfirmation(router); return };
            setRecoveryCodesList([]);
        } finally {
            isLoadingRecoveryCodes.onFalse();
        }
    }, [isLoadingRecoveryCodes, router]);

    const fetchSetupData = useCallback(async () => {
        setErrors([]);

        try {
            await Promise.all([fetchQrCode(), fetchSetupKey()]);
        } catch (err) {
            if (isPasswordConfirmation(err)) { toPasswordConfirmation(router); return };
            setQrCodeSvg(null);
            setManualSetupKey(null);
        }
    }, [fetchQrCode, fetchSetupKey, router]);

    const enable = useCallback(async () => {
        setErrors([]);

        try {
            isEnabling.onTrue();

            await enableMFA();
            await fetchSetupData();
        } catch (err) {
            setErrors((prev) => [...prev, 'Failed to enable 2FA']);
            if (isPasswordConfirmation(err)) { toPasswordConfirmation(router); return };
            throw err;
        } finally {
            isEnabling.onFalse();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isEnabling, router]);

    const confirm = useCallback(async (code: string) => {
        setErrors([]);

        try {
            await confirmMFA(code);
        } catch (err) {

            setErrors((prev) => [...prev, 'Failed to confirm 2FA']);
            if (isPasswordConfirmation(err)) { toPasswordConfirmation(router); return };
            throw err;
        }
    }, [router])

    const disable = useCallback(async () => {
        setErrors([]);

        try {
            isDisabling.onTrue();

            await disableMFA();

            clearTwoFactorAuthData();
        } catch (err) {

            setErrors((prev) => [...prev, 'Failed to disable 2FA']);
            if (isPasswordConfirmation(err)) { toPasswordConfirmation(router); return };
            throw err;
        } finally {
            isDisabling.onFalse();
        }
    }, [clearTwoFactorAuthData, isDisabling, router]);

    const regenerateCodes = useCallback(async () => {
        setErrors([]);
        try {
            await regenerateRecoveryCodes();

            await fetchRecoveryCodes();
        } catch (err) {
            setErrors((prev) => [...prev, 'Failed to regenerate 2FA codes']);
            if (isPasswordConfirmation(err)) { toPasswordConfirmation(router); return };
            throw err;
        }
    }, [fetchRecoveryCodes, router]);

    return {
        qrCodeSvg,
        manualSetupKey,
        recoveryCodesList,

        isEnabling: isEnabling.value,
        isDisabling: isDisabling.value,
        isLoadingQrCode: isLoadingQrCode.value,
        isLoadingRecoveryCodes: isLoadingRecoveryCodes.value,

        errors,

        hasSetupData,

        clearError,
        clearSetupData,
        clearTwoFactorAuthData,

        enable,
        disable,
        confirm,
        regenerateCodes,

        fetchSetupData,
        fetchRecoveryCodes,
    };
}