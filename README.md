# Ex07 Smiley Drawing using HTML5 Canvas
## Date:07.12.2026
## AIM:
To design a web application to draw a smiley face using HTML5 Canvas and JavaScript.
## DESIGN STEPS:
### Step 1:
Create an HTML5 web page with a Canvas element for drawing the smiley face.

### Step 2:
Set the width and height of the Canvas and define its drawing area.

### Step 3:
Use JavaScript to obtain the Canvas context and draw the circular face using the arc() method.

### Step 4:
Use different colors and drawing methods to create the face, eyes, nose and smiling mouth.

### Step 5:
Use CSS to create an attractive webpage and properly align the Canvas.

### Step 6:
Validate the HTML and CSS code and execute the web application in Localhost.

## PROGRAM

```
smile.html

<html>
    <head>
        <title>smile</title>
        <link href="smile.css" rel="stylesheet">
    </head>
    <body>
        <h1>SURYA NARAYANA K R S</h1>
        <h2>26017252</h2>
    
        <canvas id="graph" width="800" height="600"></canvas>
        
        <script src="smile.js"></script>
    </body>
    
</html>


smile.css


body
{
    text-align: center;
    background-color: greenyellow;
}
canvas
{
    margin-left:2%;
    text-align: center;
}



smile.js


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


```

## OUTPUT

![alt text](<Screenshot (84).png>)

![alt text](<Screenshot (85).png>)

## RESULT
Thus the program for creating Smiley using HTML5 Canvas graphics is successfully executed.
