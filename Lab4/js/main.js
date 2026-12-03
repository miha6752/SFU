document.querySelector("#restart").onclick = () => {
  for (const animation of document.querySelector(".reaction").getAnimations({subtree:true})) {
    animation.currentTime = 0;
    animation.play();
  }
};
