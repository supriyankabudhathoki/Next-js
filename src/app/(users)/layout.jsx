import "../globals.css";
import Navigation from "../components/Navigation";



export default function RootLayout({ children }) {
  return (
    <html>
    <body>
      <div>
        {children}
       <Navigation/>
       {/* <h1>this is common layout</h1> */}
      </div>
      </body>
      </html>
  );
}
