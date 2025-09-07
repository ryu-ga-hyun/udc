$(function(){
    $('header').mouseenter(function(){
        $('header').stop().animate({
            height : '346px'
        }, 100).addClass('slidedown', change)
        
    })
    $('header').mouseleave(function(){
        $('header').stop().animate({
            height: '70px'
        }, 100).removeClass('slidedown', change)
    })

    $(window).scroll(function(){
        console.log($(window).scrollTop())

        if ($(window).scrollTop() >= 100){
            $('header').addClass('slidedown')
        } else {
            $('header').removeClass('slidedown')
        }
    })


    $('.underbar').mouseenter(function(){
        $('.underbar').find('.bar').stop().animate({
            height: '3px',
            left: '0',
            width: '100%',
        }, 100)
    })
    $('.underbar').mouseleave(function(){
        $('.underbar').find('.bar').stop().animate({
            height: '3px',
            left: '100%',
            width: '0',
        }, 100)
    })

})

$(function () {
    // 팝업 버튼 a 클릭했을 때 할 일
    // a 이벤트 막기
    // 버튼on 클래스가 토글
    // 버튼 i 태그에 up down 클래스 토글
    // 팝업 텍스트는 슬라이드 토글
    $('.popup-btn a').click(function (e) {
        e.preventDefault()
        $('.popup-btn a').toggleClass('on')
        $('.popup-btn a i').toggleClass('fa-circle-up fa-circle-down')
        $('.popup-text').slideToggle();
    })
    $(function(){
    let pageOT = $('.page-start').offset().top
    $(window).resize(function(){
        pageOT = $('.page-start').offset().top
    })
    $(window).scroll(function(){
        let change = $(window).scrollTop() >= pageOT
        $('header').toggleClass('down', change)
    })

    // if($(window).scrollTop() >= pageOT){
    //     $('header').addClass('down')
    // }else {
    //     $('header').removeClass('down')
    // }
})
})