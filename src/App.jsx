import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [data, setData] = useState([]);
  const [index, setIndex] = useState(1);
  const getData = async () => {
    const response = await axios.get(
      `https://picsum.photos/v2/list?page=${index}&limit=10`
    );
    console.log(response.data);
    setData(response.data);
  };
  useEffect(() => {
    getData();
  }, [index]);
  let printData = <h3 className="text-2xl font-medium">No user found</h3>;
  if (data.length > 0) {
    printData = data.map((elem, idx) => {
      return (
        <a href={elem.url} key={idx} target="_blank">
          <div>
            <div className="h-40 w-50 rounded overflow-hidden bg-white">
              <img
                src={elem.download_url}
                alt=""
                className="h-full w-full object-cover"
              />
            </div>
            <h1 className="text-center font-medium">{elem.author}</h1>
          </div>
        </a>
      );
    });
  }

  return (
    <div className="w-full min-h-screen bg-black text-white p-5">
      <div className="flex w-full gap-3.5 justify-center mt-3 flex-wrap">
        {printData}
      </div>
      <div className="flex justify-center items-center gap-4 mt-3">
        <button
          className="bg-blue-400 font-medium px-5 py-2 rounded  active:scale-95"
          onClick={() => {
            if (index > 1) {
              setIndex(index - 1);
              setData([]);
            }
          }}
        >
          Prev
        </button>
        <button
          className="bg-blue-400 font-medium px-5 py-2 rounded active:scale-95"
          onClick={() => {
            setIndex(index + 1);
            setData([]);
          }}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default App;
