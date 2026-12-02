/* ==========================================================================
   jQuery plugin settings and other scripts
   ========================================================================== */


$(document).ready(function(){

 // Accessibility: report the open/closed state of the header menu button to screen readers.
 // The greedy-navigation plugin adds the class "close" while the extra links are shown.
 $("#site-nav > button").on("click", function(){
  $(this).attr("aria-expanded", $(this).hasClass("close") ? "true" : "false");
 });

 // Accessibility: the "Abstract" links act as buttons that show and hide the abstract.
 $(".show-abstract").attr({ "role": "button", "aria-expanded": "false" });
 $(".show-abstract").on("keydown", function(e){
  // Links respond to Enter only; buttons also respond to the space bar.
  if (e.key === " " || e.key === "Spacebar") {
   e.preventDefault();
   $(this).click();
  }
 });

 $(".show-abstract").click(function(){

  var s=$(this).parents(".projects-item").next();
  if($(s).is(":visible"))
  {
  $(s).hide();
  $(this).attr("aria-expanded", "false");
  }
  else {
    $(s).show();
    $(this).attr("aria-expanded", "true");
  }

  return false;
 })

 $(".copy-bib").click(function(){
  $(".copy-bib span").text("Copy BibTex");

  var $temp = $("<input>");
$("body").append($temp);

var s=$(this).parents(".projects-item").next();

$temp.val($(s).text()).select();
document.execCommand("copy");
$(this).find("span").text("copied");
$temp.remove();
  return false;
 })


});



