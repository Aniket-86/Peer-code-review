

const PostForm = ({
  currentPost,
  setCurrentPost,
  handleSubmit,
  editId,
}) => {
   return (
    <div className="mb-6">
      <textarea
        value={currentPost}
        onChange={(e) => setCurrentPost(e.target.value)}
        placeholder="Write post..."
        className="w-full p-3 border rounded mb-3"
      />

      <button
        onClick={handleSubmit}
        className="bg-blue-500 text-white px-4 py-2 rounded w-full"
      >
        {editId !== null ? "Update Post" : "Add Post"}
      </button>
    </div>
  );
}

export default PostForm

