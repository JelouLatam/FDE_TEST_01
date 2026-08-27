'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useComments, useCreateComment } from '@/hooks/useComments';

interface Comment {
  id: string;
  content: string;
  createdAt: string;
  user: {
    name: string;
    role: string;
  };
}

export default function CommentList({ projectId }: { projectId: string }) {
  const [newComment, setNewComment] = useState('');
  const { user } = useAuth();

  const { data: comments = [] } = useComments(projectId);

  const mutation = useCreateComment(projectId);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    mutation.mutate(newComment, {
        onSuccess: () => setNewComment('')
    });
  };

  return (
    <div className="mt-8 border-t border-border pt-8">
      <h3 className="text-lg font-medium text-foreground">Comments</h3>
      

      <div className="mt-4 space-y-4">
        {comments.length === 0 ? (
          <p className="text-muted-foreground text-sm">No comments yet.</p>
        ) : (
          comments.map((comment: Comment) => (
            <div key={comment.id} className="rounded-md bg-muted p-4">
              <div className="flex justify-between">
                <span className="font-medium text-foreground">{comment.user.name}</span>
                <span className="text-xs text-muted-foreground">
                  {new Date(comment.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-1 text-sm text-foreground">{comment.content}</p>
            </div>
          ))
        )}
      </div>

      {/* Add Comment Form */}
      {user && (
        <form onSubmit={handleSubmit} className="mt-6">
          <div>
            <label htmlFor="comment" className="sr-only">
              Add a comment
            </label>
            <textarea
              id="comment"
              name="comment"
              rows={3}
              className="block w-full rounded-md border border-input p-2 shadow-sm focus:border-ring focus:ring-ring sm:text-sm bg-background text-foreground placeholder-muted-foreground"
              placeholder="Leave a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="mt-3 inline-flex items-center rounded-md border border-transparent bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow-sm hover:bg-primary/90"
          >
            Post Comment
          </button>
        </form>
      )}
    </div>
  );
}
