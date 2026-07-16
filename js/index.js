$(function(){

    $(".nav>ul>li").hover(function(){
        $(this).find("a").addClass("on")  ;
        $(".sub, .sub_back").stop().slideDown();
    },function(){
        $(this).find("a").removeClass("on");
        $(".sub, .sub_back").stop().slideUp();
    });
});