import type { ICommentItem } from 'src/types/comment';

import PostCommentItem from './comment-item';

type Props = {
  reply: ICommentItem;
  tagUser?: string;
  onCreate: (data: Partial<ICommentItem>, commentId?: string) => void;
  onDelete: (commentId: string) => void;
};

export default function CommentReply({ reply, tagUser, onCreate, onDelete }: Props) {
  const {
    id,
    user_id,
    user: { name, photo_url },
    content,
    created_at,
  } = reply;
  return (
    <PostCommentItem
      id={id}
      name={name}
      message={content}
      created_at={created_at}
      avatar_url={photo_url}
      user_id={user_id}
      tagUser={tagUser}
      hasReply
      onCreate={onCreate}
      onDelete={onDelete}
    />
  );
}
