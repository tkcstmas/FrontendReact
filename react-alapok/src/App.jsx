/*import StudentList from "./components/StudentList";
import Header from "./components/Header";
import Footer from "./components/Footer";

export default function App(){
  return(
    <>
      <Header />
      <StudentList />
      <Footer />
    </>
  );
}*/
/*function Student({nev, ClassName, Profession}){
  return (
    <>
    <h2>{nev}</h2>
    <h3>{ClassName}</h3>
    <p>{Profession}</p>
    </>
    
  )
}
export default function App(){
  return(<Student nev="tomika"
  ClassName="asdas"
  Profession="nemtom"></Student>)
}*/
import './App.css'
function ProductCard({nev, gyarto, ar, raktaron }){
  return(
    <>
    <div className='miujsag'>
      <h1>{nev}</h1>
      <p>{gyarto}</p>
      <p>{ar}</p>
      <p>{raktaron}</p>
    </div>
    
    </>
  )
}
export default function App(){
  return(
  <>
  <ProductCard nev="Apple" gyarto="IPHONE" ar="15000000" raktaron="Raktáron van"></ProductCard>
  <ProductCard nev="das" gyarto="grd" ar="15000000" raktaron="Raktáron van"></ProductCard>
  <ProductCard nev="dgsd" gyarto="IPHOdsffNE" ar="1500dsf0000" raktaron="Raktáron van"></ProductCard>
  </>
  )
  
}


