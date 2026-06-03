<!DOCTYPE html>
<html>
<head>
    <title>Debugging Practice</title>

    <style>
        body {
            font-family: Arial;
            background-color: lightyellow;
            padding: 20px;
        }

        .box {
            width: 200px;
            height: 100px;
            background-color: blue;
            color: white;
            text-align: center;
            line-height: 100px;
        }

        button {
            padding: 10px;
            margin-top: 20px;
        }
    </style>
</head>

<body>

<h2>Debugging with Chrome DevTools</h2>

<div class="box" id="myBox">Hello Student</div>

<button onclick="checkValue()">Click Me</button>

<p id="result"></p>

<script>

let number = 10;

console.log("Number value is:", number);

function checkValue() {

    let result = number * 2;

    console.log("Result is:", result);

    document.getElementById("result").innerHTML =
    "Result: " + result;
}

</script>

</body>
</html>