import { useState } from 'react';

export default function Comments({ comments = [], onSubmit }) {
  const [text, setText] = useState('');

 const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    try {
      await onSubmit?.(text);
      setText('');
    } catch (err) {
      console.error('Comment failed:', err.message);

      if (err?.response?.status === 403) {
        alert('Please log in to post a comment.');
      } else {
        alert('Failed to post comment. Try again later.');
      }

      setText('');
    }
  };


  return (
    <section className="mt-8">
      <h2 className="text-2xl font-bold mb-4">Comments</h2>

      <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
        <textarea
          className="textarea textarea-bordered flex-1"
          placeholder="Write a comment…"
          value={text}
          onChange={(e) => setText(e.target.value)}
          rows={2}
        />
        <button type="submit" className="btn btn-primary self-end">
          Post
        </button>
      </form>

      <div className="space-y-4">
        {comments.length === 0 && (
          <p className="text-gray-400 italic">No comments yet.</p>
        )}

        {comments.map((c) => (
          <div key={c.id} className="bg-base-200 p-4 rounded shadow flex gap-4 items-start">
            {/* Avatar with tooltip */}
            <div className="tooltip tooltip-bottom" data-tip={c.username}>
              <div className="avatar placeholder">
                <div className="bg-neutral text-neutral-content w-10 h-10 rounded-full text-center leading-[2.5rem] text-xl">
                  {c.username?.charAt(0).toUpperCase()}
                </div>

              </div>
            </div>

            <div className="flex-1">
              <p className="font-semibold">{c.username}</p>
              <p className="text-sm text-gray-400">
                {new Date(c.createdAt).toLocaleString()}
              </p>
              <p className="mt-2">{c.content}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
