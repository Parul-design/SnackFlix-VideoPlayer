let likeCount = 0;

function playVideo(fileName) {
  const videoPlayer = document.getElementById("videoPlayer");
  videoPlayer.src = `videos/${fileName}`;
  videoPlayer.load();
  videoPlayer.play();
}

function likeVideo() {
  likeCount++;
  document.getElementById("likeCount").innerText = likeCount;
}

function addComment() {
  const commentInput = document.getElementById("commentInput");
  const comment = commentInput.value.trim();
  if (comment !== "") {
    const commentList = document.getElementById("commentList");
    const newComment = document.createElement("li");
    newComment.innerText = comment;
    commentList.appendChild(newComment);
    commentInput.value = "";
  }
}

document.getElementById("themeToggle").addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});
