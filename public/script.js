const socket = io();

socket.on("connect", () => console.log("Socket kuruldu"));

socket.on("prices", (data) => {
  console.log("Yeni veri:", data);
  const tbody = document.getElementById("crypto-table");
  if (!data) return;
  tbody.innerHTML = `
    <tr><td>Bitcoin</td><td>$${data.bitcoin.usd}</td></tr>
    <tr><td>Ethereum</td><td>$${data.ethereum.usd}</td></tr>
  `;
});
