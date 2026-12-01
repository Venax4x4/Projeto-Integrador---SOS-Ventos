const nav = document.querySelector(".navigation");
const menuToggle = document.querySelector(".menu-toggle");
if (menuToggle) menuToggle.addEventListener("click", () => {
  const opened = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(opened));
});
const safeButton = document.getElementById("safeButton");
if (safeButton) safeButton.addEventListener("click", () => {
  document.getElementById("statusFeedback").textContent = "Status: Você informou que está seguro.";
});
const helpButton = document.getElementById("helpButton");
if (helpButton) helpButton.addEventListener("click", () => {
  window.location.href = "contatos.html";
});
const damageForm = document.getElementById("damageForm");
if (damageForm) damageForm.addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("formFeedback").textContent = "Formulário enviado. Nenhum dado foi transmitido.";
});
const downloadButton = document.getElementById("downloadGuide");
if (downloadButton) downloadButton.addEventListener("click", () => {
  const guide = `SOS VENTOS — GUIA DE SOBREVIVÊNCIA

ANTES DA TEMPESTADE / TORNADO
- Procure um local seguro, preferencialmente um porão, cômodo interno sem janelas ou o ponto mais baixo da casa.
- Afaste-se de janelas, portas de vidro e paredes externas.
- Tenha em mãos um kit de emergência com lanterna, rádio a pilha, água potável e primeiros socorros.

DURANTE A OCORRÊNCIA
- Proteja a cabeça e o pescoço.
- Se estiver na rua ou no carro, busque abrigo seguro sob orientação das autoridades.

APÓS A TEMPESTADE
- Cuidado com fios elétricos caídos ou desencapados e tubulações de gás danificadas.
- Evite entrar em construções severamente danificadas até a vistoria das equipes responsáveis.
- Utilize os canais oficiais para comunicar danos ou informar que está seguro.`;
  const url = URL.createObjectURL(new Blob([guide], {type:"text/plain;charset=utf-8"}));
  const a = document.createElement("a"); a.href=url; a.download="guia-sos-ventos.txt"; a.click();
  URL.revokeObjectURL(url);
});
