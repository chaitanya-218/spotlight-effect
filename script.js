addEventListener('mousemove', (elem) => {
    console.log('Mouse moved!', elem.clientX, elem.clientY);
    document.body.style.setProperty('--x' , elem.clientX + 'px');
    document.body.style.setProperty('--y' , elem.clientY + 'px');
});