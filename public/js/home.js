loadCartList();
checkSelectedGame();

function checkSelectedGame() {
  const params = new Proxy(new URLSearchParams(window.location.search), {
    get: (searchParams, prop) => searchParams.get(prop),
  });
  const gameName = params.game;
  const cartKeys = Object.keys(carts);
  const exists = cartKeys.includes(gameName);
  if (exists) {
    loadCart(gameName);
  }
  else {
    randomCart();
  }
}
