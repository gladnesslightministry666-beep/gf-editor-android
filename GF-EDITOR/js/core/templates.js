/* Starter templates students can add from the command palette */
GF.TPL={
"Landing page":{"landing/index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>My Landing Page</title>
  <link rel="stylesheet" href="landing.css">
</head>
<body>
  <header class="hero">
    <h1>Build something great</h1>
    <p>A simple landing page to practise HTML and CSS.</p>
    <a class="cta" href="#about">Learn more</a>
  </header>
  <section id="about">
    <h2>About</h2>
    <p>Change this text, the colours and the layout.</p>
  </section>
</body>
</html>`,"landing/landing.css":`* { box-sizing: border-box; }
body { margin: 0; font-family: system-ui, sans-serif; }
.hero { padding: 80px 20px; text-align: center; color: white; background: linear-gradient(135deg, #0f4a17, #3ddc3c); }
.cta { display: inline-block; margin-top: 16px; padding: 12px 22px; border-radius: 8px; background: #f5c842; color: #222; text-decoration: none; font-weight: 700; }
section { max-width: 600px; margin: 40px auto; padding: 0 20px; }`},
"JavaScript practice":{"practice/index.html":`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>JavaScript practice</title>
</head>
<body>
  <h1>Counter</h1>
  <p id="count">0</p>
  <button id="add">Add 1</button>
  <script src="practice.js"><\/script>
</body>
</html>`,"practice/practice.js":`let count = 0;
const label = document.getElementById("count");

document.getElementById("add").addEventListener("click", function () {
  count++;
  label.textContent = count;
  console.log("Count is now", count);
});`}};
