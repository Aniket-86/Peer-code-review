import { useState } from "react";
import Navbar from "./components/Navbar";
import PostForm from "./components/PostForm";
import PostList from "./components/PostList";



const App = () => {

   const [posts, setPosts] = useState([]);
  const [currentPost, setCurrentPost] = useState("");
  const [editId, setEditId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  // create and update
  const handleSubmit = () => {
    if (currentPost === "") return;

    if (editId !== null) {
      const updatedPosts = posts.map((post, index) =>
        index === editId ? currentPost : post
      );
      setPosts(updatedPosts);
      setEditId(null);
    } else {
      setPosts([...posts, currentPost]);
    }

    setCurrentPost("");
      setShowForm(false);
  };

  //  delete
  const handleDelete = (index) => {
    const filteredPosts = posts.filter((_, i) => i !== index);
    setPosts(filteredPosts);
  };

  // edit
  const handleEdit = (index) => {
    setCurrentPost(posts[index]);
    setEditId(index);
    setShowForm(true);
  };
  return (
   
  <div className="min-h-screen bg-gray-100">
      <Navbar showForm={showForm} setShowForm={setShowForm} />

      <div className="max-w-xl mx-auto p-4">
        

        {showForm ? (
          <PostForm
            currentPost={currentPost}
            setCurrentPost={setCurrentPost}
            handleSubmit={handleSubmit}
            editId={editId}
          />
        ) : (
          <PostList
            posts={posts}
            handleDelete={handleDelete}
            handleEdit={handleEdit}
          />
        )}

      </div>
    </div>
  
  )
}

export default App


 
