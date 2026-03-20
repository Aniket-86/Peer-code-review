        
const PostItem = ({
  post,
  index,
  handleDelete,
  handleEdit,
}) => {
 return (
   <div className="bg-white p-5 rounded-2xl shadow-md hover:shadow-lg transition">
      
    
      <p className="text-gray-800 text-base leading-relaxed">
        {post}
      </p>
      
      <div className="mt-4 flex justify-end gap-3">
        
        <button
          onClick={() => handleEdit(index)}
          className="bg-yellow-400 hover:bg-yellow-500 text-black px-4 py-1 rounded-full text-sm transition cursor-pointer" >
          ✏️ Edit
        </button>

        <button
          onClick={() => handleDelete(index)}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-full text-sm transition cursor-pointer" >
          🗑 Delete
        </button>

      </div>
    </div>
  );
}

export default PostItem

