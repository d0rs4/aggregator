import React from "react";
import { SelectChangeEvent } from "@/app/types/type";

interface SelectOptionsProps<T> {
  handleParameterSelect: (
    selectedFilterParameter: string,
    event: SelectChangeEvent,
  ) => void;
  selectedFilterParameter: string;
  filterParameter: Array<T>;
  parameter: string;
}

function SelectOptions<T>({
  handleParameterSelect,
  selectedFilterParameter,
  filterParameter,
  parameter,
}: SelectOptionsProps<T>) {
  return (
    <>
      <select
        className="p-2 border border-gray-300 rounded focus:outline-none w-full"
        onChange={(event: SelectChangeEvent) =>
          handleParameterSelect(selectedFilterParameter, event)
        }
      >
        {filterParameter.map((item: any) => (
          <option key={item.id} value={item.id}>
            {item[parameter]}
          </option>
        ))}
      </select>
    </>
  );
}

export default SelectOptions;
