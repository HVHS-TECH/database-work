var GLOBAL_user
const HTML_OUTPUT = document.getElementById("highScores");

function fb_login(){
  authenticationListener = firebase.auth().onAuthStateChanged(fb_handleLogin);
};

function fb_handleLogin(_user){
  if(_user){
    console.log("user is logedined")
    GLOBAL_user = _user 
    console.log(GLOBAL_user.uid)
  } else {
    fb_popupLogin();
    console.log("loging in user")
  };
};

function fb_popupLogin(){
  var provider = new firebase.auth.GoogleAuthProvider();

  firebase.auth().signInWithPopup(provider).then((result) => {
    GLOBAL_user = result.user;
    console.log("log in user")
  })
};

function fb_logout(){
  authenticationListener();
  firebase.auth().signOut();
  console.log("loged out >:) evilness")
};

function writeForm(){
    // Get the form data
    const age = document.getElementById("age").value;
    const name = document.getElementById("name").value;
    console.log(age)
    console.log(name)
    firebase.database().ref('/users').set(GLOBAL_user.uid)
    firebase.database().ref('/users/' + GLOBAL_user.uid).set({
      name: name,
      age: age,
      GDScore: {
        score: 0,
        highScore: 0
      }
    })
    firebase.database().ref('/users').once("value", display, fb_readError)
    firebase.database().ref('/users/' + GLOBAL_user.uid).once("value", display, fb_readError)
};

function display(snapshot){
  dbData = snapshot.val();
  console.log(dbData)
  if(dbData == null){
    console.log("nothing")
  } else {

  }
};

function fb_readError(error){
  console.log("uh oh somthing went very very wrong");
  console.error(error);
};

function displayHighScores(snapshot){
  dbData = snapshot.val();
  snapshot.forEach(fb_showOneScore)
};

function fb_showOneScore(child){
  console.log(child.val().name + " got " + child.val().GDScore.highScore)
  HTML_OUTPUT.innerHTML = child.val().name + ": " + child.val().GDScore.highScore
}

function fb_highScoreListener(){
  console.log("listen")
  firebase.database().ref('/users').on("value", displayHighScores)
};