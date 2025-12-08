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
    <div className="mt-8 border-t border-gray-200 pt-8">
      <h3 className="text-lg font-medium text-gray-900">Comments</h3>
      

      <div className="mt-4 space-y-4">
        {comments.length === 0 ? (
          <p className="text-gray-500 text-sm">No comments yet.</p>
        ) : (
          comments.map((comment: Comment) => (
            <div key={comment.id} className="rounded-md bg-gray-50 p-4">
              <div className="flex justify-between">
                <span className="font-medium text-gray-900">{comment.user.name}</span>
                <span className="text-xs text-gray-500">
                  {new Date(comment.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="mt-1 text-sm text-gray-700">{comment.content}</p>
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
              className="block w-full rounded-md border border-gray-300 p-2 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm"
              placeholder="Leave a comment..."
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
          </div>
          <button
            type="submit"
            className="mt-3 inline-flex items-center rounded-md border border-transparent bg-indigo-600 px-4 py-2 text-sm font-medium text-white shadow-sm hover:bg-indigo-700"
          >
            Post Comment
          </button>
        </form>
      )}
    </div>
  );
}
