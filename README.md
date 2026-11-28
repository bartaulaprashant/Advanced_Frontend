## NPM and bundlers

- npm (Node Package Manager) is the default package manager for Node.js, providing a vast ecosystem of reusable JavaScript code. It allows developers to easily share, discover, and install packages (libraries and tools) for their projects. npm consists of a command-line interface for package installation and management, and an online repository of open-source packages. It handles dependency management, version control, and script running for Node.js projects.

## Formatter and Modules Bundlers 

#### A formatter is a tool that automatically organizes your code according to a consistent style guide(prettier).

#### A module bundler takes many small JavaScript (or CSS, images, etc.) files and bundles them into fewer files (often one), typically for performance and compatibility(vite, webpack, parcel)
* Bundlers are helpers. They only make sense when you're using tools, libraries, or modern syntax that browsers can't understand directly. so can install them alone like vite or webpack but they only make sense when used to bundle frontend code

-Browsers don’t natively support ES6 import/export for local files without a server.

-Reduces HTTP requests (many small files → one bundle).

-Applies optimizations like minification, tree-shaking, and code splitting.


##### process of vite
-firslt we initialize npm into the directory. then we can install vite as a dependencies in the nodemodules folder with npm i vite --save-dev or install it along with enternal packages or frameworks like react etc. then vite automatically scans for a entry point usually main js file and look for all imports in the file then it bundles all dependencies and third party packages by searching from node_modules folder  into a single optimized file for faster execution. then it minimizes js and css file, optimize and inline assets and remove unused code. vite automatically works under the hood when you install it into your projects. vite config file are for You only need to write a vite.config.js file if you want to customize things like:
-Add aliases (@ → src/)
-Add additional plugins (Vue, React, legacy browser support)
-Override build output directory, port, server proxying, etc.


#### package.json explanation 
{

    Identifies your project. Often used when publishing to npm
  "name": "my-vite-app",
  "version": "1.0.0",

  run task via npm run 
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },

  These are the packages your app needs to run, like React, Vue, or Axios. they provide blueprint for installing packages using npm commands
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  },
  "devDependencies": {
    "vite": "^5.0.0",
    "tailwindcss": "^3.4.0",
    "postcss": "^8.4.0",
    "autoprefixer": "^10.4.0"
  }
}


#### How the web works 
- The web files are stored on some server
- user enters the domain name of the website and sends request through their browser to the server. The domain consist of multiple parts, mainly google(the secondary level domain) and .com(the top level domain)
- your request then flows through your modem to the ISP when then sends the request to the Domain name System(DNS)- it is a system that allows servers to assign names for its IP address so that users dont have to type in ip addresses to access the resources, the communication through protocols and ip addresses are handled by DNS servers. 
- finally the server processes the request and sends response in the for of markup html, json, images, video or other resources. 


#### CORS and HTTPS
- HTTPS is the secure version of HTTP. It ensures that the data sent between your browser and the website is encrypted using SSL/TLS.
- Why it's important:

Encryption: Prevents third parties from reading your data (e.g., login credentials, credit card numbers).
Authentication: Verifies that the site you’re communicating with is legitimate.
Data Integrity: Prevents tampering with the data during transit.

- CORS
What is it?
CORS is a browser security feature that restricts cross-origin HTTP requests initiated from scripts running in the browser.

Same-Origin Policy (SOP):
By default, web pages can only make requests to the same domain they were loaded from (same protocol + domain + port).


#### content security policy 
- CSP is a security feature that helps prevent Cross-Site Scripting (XSS), data injection, and other code-injection attacks by restricting where resources (like JS, CSS, images) can be loaded from.

Why it's important:
It stops attackers from injecting malicious scripts into your pages by defining trusted sources of content.You set CSP rules via the Content-Security-Policy HTTP header or <meta> tag.

-Blocks malicious inline scripts.
-Prevents mixed content issues (like HTTP scripts in an HTTPS page).
-Helps detect and mitigate code injection vulnerabilities.


#### Securing the frontend 
- use https over http for increased SEO and security. you can do this by getting a SSL certificate from certification authorities 
- injext <meta http-equiv="Content-security-policy" content="default-src 'self'; script-src 'self'; style-src 'self';"> in to the headers of your html file for protection against XSS, and other code injection attacks. it defines which resources the browseer can load on your site protecting from malicious scripts. 
- avoid eval(), innerHtml, settimtouts with dynamic strings are vulnerable to XSS attacks. avoid them using json parse, use textContent instead of innerHtml etc. 
- sanitize user inputs 
- dont store sensitive information in browser cookies or sessions. only store http only cookie or session tokens on browser. 
- implement rate limiting on apis and other expensive and sensitive functions like login attempts to reduce traffic and prevent denial of service attacks
- dont expose api keys, credentials in frontend code 
- regularly audit and update dependencies 
- 

#### frontend tips
- go over basics once in a while from official or other websites like mdn or youtube or w3 tutorial. 