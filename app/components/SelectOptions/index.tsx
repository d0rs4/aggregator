import React from "react";

export const SelectOptions = ({
  handleParameterSelect,
  selectedFilterParameter,
  filterParameter,
  parameter,
}) => {
  return (
    <>
      <select
        className="p-2 border border-gray-300 rounded focus:outline-none w-full"
        onChange={() => handleParameterSelect(selectedFilterParameter)}
      >
        {filterParameter.map((item: any, index: any) => (
          <option key={item.id} value={item.id}>
            {item[parameter]}
          </option>
        ))}
      </select>
    </>
  );
};
