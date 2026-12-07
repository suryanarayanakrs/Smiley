var a = document.getElementById('graph');
var y = a.getContext('2d');


y.beginPath();
y.arc(400, 300, 150, 0, 2 * Math.PI);
y.fillStyle = 'yellow';
y.fill();


y.strokeStyle = 'black';
y.lineWidth = 5;
y.lineCap = 'round';
y.stroke();

y.beginPath();
y.arc(350, 250, 30, 0,  Math.PI);
y.fillStyle = 'black';
y.fill();

y.beginPath();
y.arc(450, 250, 30, 0,  Math.PI);
y.fill();

y.beginPath();
y.arc(400, 320, 65, 1, Math.PI);
y.stroke();
