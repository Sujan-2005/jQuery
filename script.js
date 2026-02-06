$("h1").addClass("big-title")

/*
$("button").click(function(){
    $("h1").css("color", "purple")
})
*/

$(document).keypress(function(event){
    $("h1").text(event.key);
})

