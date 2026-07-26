import React, { useEffect, useState, type FormEvent } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchProjectDetails, postProjectComment } from '../api/projects';
import {type  Project,type  Comment } from '../types/backend'; // Ensure these types are imported

// Helper function to format date/time
const formatDateTime = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleTimeString() + ' ' + date.toLocaleDateString();
};

const ProjectDetailPage: React.FC = () => {
    const { token, user } = useAuth();
    const { id } = useParams<{ id: string }>();
    const projectId = id ? parseInt(id) : null;
   
    // State for project data and fetching status
    const [project, setProject] = useState<Project | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // State for comment form
    const [newCommentContent, setNewCommentContent] = useState('');
    const [isPosting, setIsPosting] = useState(false);
    const [postError, setPostError] = useState<string | null>(null);

    // --- Data Fetch Logic ---
    const loadProject = async () => {
        if (!token || !projectId) return;

        try {
            setLoading(true);
            const data = await fetchProjectDetails(projectId, token);
            setProject(data);
            setError(null);
        } catch (err: any) {
            setError(err.message || "Failed to load project details.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadProject();
    }, [token, projectId]);


    // --- Comment Submission Handler ---
    const handleCommentSubmit = async (e: FormEvent) => {
        e.preventDefault();
        if (!newCommentContent.trim() || !projectId || isPosting || !user) return;

        setPostError(null);
        setIsPosting(true);

        try {
            const freshComment: Comment = await postProjectComment(projectId, { content: newCommentContent }, token!);
           
            // Immediately update the local state with the new comment
            setProject(prevProject => {
                if (!prevProject) return null;
               
                // Attach the current user's details for instant display without re-fetching
                const commentWithAuthor: Comment = {
                    ...freshComment,
                    user: {
                        id: user.id,
                        name: user.name,
                        email: user.email,
                        role: user.role,
                        // Add other necessary author fields here if needed
                    }
                };

                return {
                    ...prevProject,
                    // Ensure comments is an array before appending
                    comments: [...(prevProject.comments || []), commentWithAuthor]
                };
            });
           
            setNewCommentContent('');
        } catch (err: any) {
            setPostError(err.message || 'Failed to post comment.');
        } finally {
            setIsPosting(false);
        }
    };


    if (loading) return <div className="p-8 text-center">Loading Project...</div>;
    if (error) return <div className="p-8 text-red-600 text-center">Error: {error}</div>;
    if (!project) return <div className="p-8 text-center">Project not found.</div>;


    return (
        <div className="max-w-4xl mx-auto py-8">
            {/* Project Details Section */}
            <h1 className="text-3xl font-extrabold text-gray-900 mb-2">{project.name}</h1>
            <p className="text-gray-600 mb-6 whitespace-pre-line">{project.description}</p>
           
            {/* Status and Client Info */}
            <div className="mb-8 p-4 bg-gray-50 rounded-lg flex justify-between shadow-sm">
                <div>
                    <span className="text-sm font-medium text-gray-500">Assigned Client:</span>
                    <p className="text-lg font-semibold text-gray-800">{project.client?.name || 'N/A'}</p>
                </div>
                <div>
                    <span className="text-sm font-medium text-gray-500">Status:</span>
                    <span className={`ml-2 px-3 py-1 text-sm font-semibold rounded-full ${
                        project.status === 'active' ? 'bg-blue-100 text-blue-800' :
                        project.status === 'completed' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                    }`}>
                        {project.status.toUpperCase()}
                    </span>
                </div>
            </div>

            {/* --- Comment Section --- */}
            <div className="mt-10">
                <h2 className="text-2xl font-bold text-gray-900 border-b pb-2 mb-4">Discussion ({project.comments?.length || 0})</h2>

                {/* Comment List */}
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto pr-2">
                    {project.comments?.map(comment => (
                        <div key={comment.id} className="p-4 bg-white shadow rounded-lg border-l-4
                            // Highlight Admin comments with a distinct color
                            ${comment.author?.role === 'Admin' ? 'border-indigo-400' : 'border-gray-200'}">
                           
                            <div className="flex justify-between items-start mb-1">
                                <span className={`font-semibold ${comment.user?.role === 'Admin' ? 'text-indigo-700' : 'text-gray-700'}`}>
                                    {comment.user?.name || 'Unknown User'}
                                    {comment.user?.role === 'Admin' && <span className="ml-2 text-xs font-normal px-2 py-0.5 bg-indigo-100 text-indigo-600 rounded-full">Admin</span>}
                                </span>
                                <span className="text-xs text-gray-400">
                                    {formatDateTime(comment.createdAt)}
                                </span>
                            </div>
                            <p className="text-gray-700 whitespace-pre-line">{comment.content}</p>
                        </div>
                    ))}
                    {(project.comments?.length === 0 || !project.comments) && (
                        <p className="text-gray-500 italic p-4 text-center">No comments yet. Start the discussion!</p>
                    )}
                </div>

                {/* Comment Submission Form */}
                <form onSubmit={handleCommentSubmit} className="bg-gray-50 p-6 rounded-lg shadow-inner">
                    <h3 className="text-lg font-semibold text-gray-800 mb-3">Post a Comment</h3>
                    {postError && <p className="text-red-500 mb-3">{postError}</p>}
                   
                    <textarea
                        value={newCommentContent}
                        onChange={(e) => setNewCommentContent(e.target.value)}
                        rows={3}
                        placeholder="Type your comment here..."
                        required
                        className="w-full p-3 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 resize-none"
                        disabled={isPosting}
                    />
                   
                    <button
                        type="submit"
                        disabled={isPosting || !newCommentContent.trim()}
                        className="mt-3 px-4 py-2 bg-indigo-600 text-white font-medium rounded-md hover:bg-indigo-700 disabled:opacity-50"
                    >
                        {isPosting ? 'Posting...' : 'Submit Comment'}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ProjectDetailPage;