import { useSelector, useDispatch } from "react-redux";
import { setNameInput, setQuantityInput, setEditIndex, addProduct, incrementQuantity, decrementQuantity, deleteProduct } from "./redux/TodoSlice";
// import Input from "./input";
import styled from 'styled-components';
// import Card from './card'

function App() {
  const dispatch = useDispatch();
  const nameInput = useSelector((state) => state.todos.nameInput);
  const quantityInput = useSelector((state) => state.todos.quantityInput);
  const products = useSelector((state) => state.todos.products);
  const editIndex = useSelector((state) => state.todos.editIndex);

  return (
    <div className="d-flex justify-content-center align-items-center min-vh-100 " style={{display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh', background: '#f0f4f8'}}>
    
      <div className= "bg-white p-6 rounded-lg shadow-lg ">
        <h1 className="text-2xl font-bold mb-4 text-center">Product Manager</h1>

        <div className="flex gap-2 mb-4 justify-content-center">
          

<StyledWrapper>
      <div className="form">
        <input className="input" placeholder="Product name" required type="text"   value={nameInput}  
            onChange={(e) => dispatch(setNameInput(e.target.value))}
            onKeyDown={(e) => e.key === "Enter" && dispatch(addProduct())}/>
        <span className="input-border" />
        
      </div>
    </StyledWrapper>
    <StyledWrapper>
      <div className="form">
        <input className="inputt" placeholder="Quantity" required type="number"   value={quantityInput}   
            onChange={(e) => dispatch(setQuantityInput(Number(e.target.value)))}
            onKeyDown={(e) => e.key === "Enter" && dispatch(addProduct())}/>
        <span className="input-border" />

      </div>
    </StyledWrapper>
          
<button
  className="font-sans flex justify-center gap-2 items-center mx-auto shadow-xl text-lg text-gray-50 bg-[#00f] backdrop-blur-md lg:font-semibold isolation-auto border-gray-50 before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#FFFFFF] hover:text-black before:-z-10 before:aspect-square before:hover:scale-200 before:hover:duration-500 relative z-10 px-4 py-2 overflow-hidden border-2 rounded-full group"
  type="submit" onClick={() => dispatch(addProduct())}
>
{editIndex !== null ? "Save" : "Add"}
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 16 19"
    className="w-8 h-8 justify-end bg-gray-50 group-hover:rotate-90 group-hover:bg-gray-50 text-gray-50 ease-linear duration-300 rounded-full border border-gray-700 group-hover:border-gray-700 p-2 rotate-45"
  >
    <path
      className="fill-gray-900 group-hover:fill-gray-800"
      d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
    ></path>
  </svg>
</button>

          
        </div>

        <ul className="space-y-2">
          {products.map((product, index) => (
            <li key={product.id} className="flex justify-between items-center bg-gray-50 p-2 rounded">
              <span className="flex-1">
                {product.name} (Q: {product.quantity})
              </span>
              <div className="flex items-center">
                <button className="text-lg font-bold px-2" onClick={() => dispatch(decrementQuantity(index))}>-</button>
                <button className="text-lg font-bold px-2" onClick={() => dispatch(incrementQuantity(index))}>+</button>
              </div>
              <button
                className="text-sm text-gray-700 mr-2 px-3 py-1 rounded bg-gray-100 hover:bg-gray-200"
                onClick={() => dispatch(setEditIndex(index))}
              >
                Edit
              </button>
              
              <button
                className="text-red-500 hover:text-red-700"
                onClick={() => dispatch(deleteProduct(index))}
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* <Input/> */}
    </div>


  );
}

const StyledWrapper = styled.div`
  .form {
   --width-of-input: 200px;
   --border-height: 1px;
   --border-before-color: rgba(221, 221, 221, 0.39);
   --border-after-color: #5891ff;
   --input-hovered-color: #4985e01f;
   position: relative;
   width: var(--width-of-input);
  }
  /* styling of Input */
  .input {
   color: #000;
   font-size: 0.9rem;
   background-color: transparent;
   width: 100%;
   box-sizing: border-box;
   padding-inline: 0.5em;
   padding-block: 0.7em;
   border: none;
   border-bottom: var(--border-height) solid var(--border-before-color);
  } 
  /* styling of animated border */
   .input-border {
   position: absolute;
   background: var(--border-after-color);
   width: 0%;
   height: 2px;
   bottom: 0;
   left: 0;
   transition: 0.3s;
  }
  /* Hover on Input */
  input:hover {
   background: var(--input-hovered-color);
  }

  input:focus {
   outline: none;
  }
  /* here is code of animated border */
  input:focus ~ .input-border {
   width: 100%;
  }
  /* === if you want to do animated border on typing === */
  /* remove input:focus code and uncomment below code */
  /* input:valid ~ .input-border{
    width: 100%;
  }
  .toggle-btn {
    font-weight: 600;
    letter-spacing: 0.5px;
    box-shadow: 0 4px 16px rgba(37,99,235,0.15), 0 1.5px 6px rgba(30,64,175,0.10);
    background: linear-gradient(90deg, #2563eb 0%, #1e40af 100%);
    color: #fff;
    border: none;
    outline: none;
    cursor: pointer;
    position: relative;
    overflow: hidden;
    transition: background 0.3s, color 0.3s, box-shadow 0.3s;
  }
  .toggle-btn::before {
    content: "";
    position: absolute;
    left: 50%;
    top: 50%;
    width: 0;
    height: 0;
    background: rgba(37,99,235,0.2);
    border-radius: 50%;
    transform: translate(-50%, -50%);
    transition: width 0.4s cubic-bezier(0.4,0,0.2,1), height 0.4s cubic-bezier(0.4,0,0.2,1);
    z-index: 0;
  }
  .toggle-btn:active::before {
    width: 200%;
    height: 200%;
  }
  .toggle-btn:hover {
    background: linear-gradient(90deg, #1e40af 0%, #2563eb 100%);
    color: #e0e7ff;
    box-shadow: 0 8px 24px rgba(37,99,235,0.25), 0 2px 8px rgba(30,64,175,0.15);
  }
  .toggle-btn span {
    position: relative;
    z-index: 1;
  }
`;

export default App;
