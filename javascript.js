function calculateCalories() {
  let age = document.getElementById("age").value;
  let gender = document.getElementById("gender").value;
  let height = document.getElementById("height").value;
  let weight = document.getElementById("weight").value;
  let activity = document.getElementById("activity").value;

  if (age == "" || height == "" || weight == "") {
    document.getElementById("result").innerHTML = "Please fill all fields";
    return;
  }

  let bmr;

  if (gender === "male") {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  }

  let calories = bmr * activity;

  document.getElementById("result").innerHTML =
    "Your Daily Calorie Need: <br> 🔥 " + Math.round(calories) + " kcal/day";
}
