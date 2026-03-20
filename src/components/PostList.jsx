import PostItem from "./PostItem";

import React from 'react'

const PostList = ({ posts, handleDelete, handleEdit }) => {
 return (
      <div className="space-y-4">
      
      {posts.length === 0 ? (
        <div className="text-center text-gray-500 mt-10">
          <p className="text-lg">No posts yet 😔</p>
          <p className="text-sm">Click "Create Post" to add one</p>
        </div>
      ) : (
        posts.map((post, index) => (
          <PostItem
            key={index}
            post={post}
            index={index}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        ))
      )}

    </div>
  );
}

export default PostList
