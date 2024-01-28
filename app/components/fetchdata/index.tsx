import React from "react";

function FetchData<T>(
  filterParameter: string,
  setFilteredData: React.Dispatch<React.SetStateAction<Array<T>>>,
  setLoading: React.Dispatch<React.SetStateAction<boolean>>,
) {
  fetch(`/api/${filterParameter}`)
    .then((res) => res.json())
    .then((data) => {
      // Set loading to false after receiving the response
      setLoading(false);

      setFilteredData(
        data[filterParameter].map(
          (item: { id: string; [key: string]: string }) => item,
        ),
      );
    })
    .catch((error) => {
      // Handle error and set loading to false
      console.error("Error fetching data:", error);
      setLoading(false);
    });
}
export default FetchData;
