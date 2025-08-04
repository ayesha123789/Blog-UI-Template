// Blog post data
const blogs = [
  {
    title: "Understanding CSS Grid",
    desc: "A beginner’s guide to CSS Grid layout and how to build complex layouts with ease.",
    img: "https://picsum.photos/300/200?random=1"
  },
  {
    title: "JavaScript DOM Tricks",
    desc: "Master the Document Object Model to create interactive web pages without frameworks.",
    img: "https://picsum.photos/300/200?random=2"
  },
  {
    title: "Responsive Design Tips",
    desc: "Make your websites look great on any device using media queries and flexible layouts.",
    img: "https://picsum.photos/300/200?random=3"
  },
  {
    title: "Flexbox vs Grid",
    desc: "Compare the strengths and weaknesses of Flexbox and Grid in modern web development.",
    img: "https://picsum.photos/300/200?random=4"
  },
  {
    title: "Mastering Media Queries",
    desc: "Learn how to make your website fully responsive using custom breakpoints.",
    img: "https://picsum.photos/300/200?random=5"
  },
  {
    title: "Creating a Blog Template",
    desc: "Build a beautiful, responsive blog UI using just HTML, CSS, and a bit of JS.",
    img: "https://picsum.photos/300/200?random=6"
  }
];

const postsPerPage = 3;
let currentPage = 1;
let filteredBlogs = [...blogs]; // For search

// Render blogs
function renderBlogs() {
  const blogContainer = document.getElementById("blogContainer");
  blogContainer.innerHTML = "";

  const start = (currentPage - 1) * postsPerPage;
  const end = start + postsPerPage;
  const blogsToShow = filteredBlogs.slice(start, end);

  if (blogsToShow.length === 0) {
    blogContainer.innerHTML = `<p>No blogs found.</p>`;
    return;
  }

  blogsToShow.forEach((blog) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${blog.img}" alt="Blog Image">
      <h2>${blog.title}</h2>
      <p>${blog.desc}</p>
    `;
    blogContainer.appendChild(card);
  });

  renderPagination();
}

// Render pagination
function renderPagination() {
  const totalPages = Math.ceil(filteredBlogs.length / postsPerPage);
  const paginationContainer = document.getElementById("pagination");
  paginationContainer.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.textContent = i;
    if (i === currentPage) btn.classList.add("active");
    btn.onclick = () => {
      currentPage = i;
      renderBlogs();
    };
    paginationContainer.appendChild(btn);
  }
}

// Handle search
document.getElementById("searchInput").addEventListener("input", function (e) {
  const keyword = e.target.value.toLowerCase();
  filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(keyword) ||
    blog.desc.toLowerCase().includes(keyword)
  );
  currentPage = 1;
  renderBlogs();
});

// Initial render
renderBlogs();
