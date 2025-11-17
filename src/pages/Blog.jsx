import React, { useState } from "react";
import "./Blog.css";

function Blog() {
  const [modalData, setModalData] = useState(null);

   const blogs = [
    {
      img: "./assests/tracker.jpg",
      title: "Understanding IP Address Basics",
      text:
        "An IP address is a unique number assigned to every device connected to the internet. It helps identify and communicate with other devices online.",
    },
    {
      img: "./assests/howtotrack.jpg",
      title: "How to Track an IP Address",
      text:
        "Tracking an IP address helps you find approximate location and ISP details. It is useful for network troubleshooting and security.",
    },
    {
      img: "./assests/networksecurity.jpg",
      title: "Top Tools for Network Security",
      text:
        "Learn about tools that help monitor, protect, and secure your network against online threats.",
    },
    {
      img: "./assests/future.jpg",
      title: "The Future of IP Tracking",
      text:
        "Technology continues to advance, bringing more accurate IP tracking and cybersecurity innovations.",
    },
  ];
  const openModal = (blog) => setModalData(blog);
  const closeModal = () => setModalData(null);

  return (
    <>
      <div className="blog-container">
        {blogs.map((blog, index) => (
          <div className="blog-card" key={index} onClick={() => openModal(blog)}>
            <img src={blog.img} alt={blog.title} className="blog-img" />
            <h3>{blog.title}</h3>
            <p>{blog.text.substring(0, 80)}...</p>
          </div>
        ))}
      </div>

      {modalData && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <img src={modalData.img} alt={modalData.title} className="modal-img" />
            <h2>{modalData.title}</h2>
            <p>{modalData.text}</p>
            <button className="btn btn-primary" onClick={closeModal}>
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}

export default Blog;
