const postsContainer = document.querySelector("#posts");
const searchInput = document.querySelector("#search");
const sortSelect = document.querySelector("#sort");

async function getPosts() {
  let url = "http://localhost:5000/posts";

  const searchValue = searchInput.value;
  const sortValue = sortSelect.value;
  const queryParams = [];

  if (searchValue) {
    queryParams.push(`search=${encodeURIComponent(searchValue)}`);
  }

  if (sortValue) {
    queryParams.push(`sort=${sortValue}`);
  }

  if (queryParams.length > 0) {
    url += `?${queryParams.join("&")}`;
  }

  const response = await fetch(url);
  const posts = await response.json();

  postsContainer.innerHTML = "";

  for (const post of posts) {
    const postResponse = await fetch(`http://localhost:5000/posts/${post.id}`);
    const postWithComments = await postResponse.json();

    const commentsHTML =
      postWithComments.comments.length > 0
        ? postWithComments.comments
            .map(
              (comment) => `
          <div class="comment">
            <p>${comment.content}</p>
            <p class="comment-author">— ${comment.author}</p>
          </div>
        `,
            )
            .join("")
        : "<p class='no-comments'>Inga kommentarer ännu</p>";

    postsContainer.innerHTML += `
      <div class="game">
        <h2>${post.title}</h2>
        <p>${post.content}</p>
        <p>${post.author}</p>
        <p>${post.created_at}</p>
        <div class="comments-section">
          <h3>Kommentarer</h3>
          ${commentsHTML}
        </div>
      </div>
    `;
  }
}

getPosts();
searchInput.addEventListener("input", getPosts);
sortSelect.addEventListener("change", getPosts);
