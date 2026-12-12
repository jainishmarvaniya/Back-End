"use client";
import React, { useState } from "react";

export default function Calc() {
  const [exp, setExp] = useState("");

  function handleClick(value:any) {
    if (value === "=") {    
        setExp(eval(exp).toString());
    }else if (value === "->") {
      setExp(exp.slice(0, -1));
    } else if (value === "AC") {
      setExp("");
    } else {
      setExp(exp + value);
    }
  }

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-dark text-light">
      <div className="card shadow-lg p-3" style={{ width: "320px", borderRadius: "1rem" }}>
        <input
          type="text"
          className="form-control mb-3 text-end fs-4 fw-bold"
          value={exp}
          readOnly
        />

        <table className="table table-borderless text-center mb-0">
          <tbody>
            <tr>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("7")}>7</button></td>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("8")}>8</button></td>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("9")}>9</button></td>
              <td><button className="btn btn-warning w-100" onClick={() => handleClick("/")}>÷</button></td>
            </tr>
            <tr>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("4")}>4</button></td>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("5")}>5</button></td>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("6")}>6</button></td>
              <td><button className="btn btn-warning w-100" onClick={() => handleClick("*")}>×</button></td>
            </tr>
            <tr>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("1")}>1</button></td>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("2")}>2</button></td>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("3")}>3</button></td>
              <td><button className="btn btn-warning w-100" onClick={() => handleClick("-")}>−</button></td>
            </tr>
            <tr>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick("0")}>0</button></td>
              <td><button className="btn btn-dark w-100" onClick={() => handleClick(".")}>.</button></td>
              <td><button className="btn btn-success w-100" onClick={() => handleClick("=")}>=</button></td>
              <td><button className="btn btn-warning w-100" onClick={() => handleClick("+")}>+</button></td>
            </tr>
            <tr>
              <td colSpan={2}>
                <button className="btn btn-danger w-100" onClick={() => handleClick("AC")}>AC</button>
              </td>
              <td colSpan={2}>
                <button className="btn btn-secondary w-100" onClick={() => handleClick("->")}>⌫</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

