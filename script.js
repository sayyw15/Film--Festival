/*
 * 独立版交互脚本 (script.js)
 * 包含了由于脱离 React Framer Motion 后，在普通 HTML 环境下所需的关键动效
 * 比如：Intersection Observer 滚动淡入、首屏视差滚动效果
 */

document.addEventListener("DOMContentLoaded", () => {
    console.log('script.js 已加载：独立的 Vanilla JS 交互逻辑已注入。');
    
    // 1. 滚动淡入动画 (取代 React 的 FadeIn 组件)
    const observerOptions = {
        root: null,
        rootMargin: "-50px", // 提前 50px 触发
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // 当元素进入视口，添加 is-visible 类
                entry.target.classList.add("is-visible");
                // 动画执行一次后取消挂载，保证性能
                obs.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // 将普通 HTML 内所有需要淡入的元素加上 .fade-in-section 类
    const fadeElements = document.querySelectorAll('.fade-in-section');
    fadeElements.forEach(el => observer.observe(el));

    // 2. 简单的首屏视差滚动逻辑 (取代 useScroll 和 useTransform)
    const heroContent = document.querySelector('.hero-content');
    
    if (heroContent) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            
            // 当滚动超过视口高度时不再计算，提升滚动性能
            if (scrollY > window.innerHeight) return;
            
            // 基于滚动距离计算透明度和缩放
            // scrollY 在 0 到 ~500 之间变换
            const opacity = Math.max(1 - (scrollY * 0.0025), 0);
            const scale = Math.max(1 - (scrollY * 0.0005), 0.95);
            
            heroContent.style.opacity = opacity;
            heroContent.style.transform = `scale(${scale}) translateY(${scrollY * 0.2}px)`;
        });
    }

    // 3. 简单的平滑滚动锚点导航 (可选辅助)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
