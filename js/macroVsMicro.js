//in this code snippet the promise is logged before the timeout, even though the timeout is set to 0 milliseconds. so by logic it should have printed before promise, but in js the event loop handles the microtasks (like promises) before the macrotasks (like setTimeout). so the promise will always be executed before the timeout, even if the timeout is set to 0 milliseconds. some other microtasks are(await, mutation observer API etc) are also handled before the macrotasks. some macro tasks are (timeout, intervals, dom manipulation and rendering, i/o operations, event handlers, network requests (fetch, XMLhttp etc))
console.log('start')

setTimeout(() => {
    console.log('timeout');
}, 0);

Promise.resolve().then(()=>{
    console.log('promise');
})