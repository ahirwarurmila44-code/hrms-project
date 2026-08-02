import { useMemo } from "react";
import { debounce } from "../../utils/debounce";
import { FaSearch } from "react-icons/fa";

export default function SearchBox({

    params,

    setParams

}) {

    const search = useMemo(() =>

        debounce((value) => {

            setParams(previous => ({

                ...previous,

                search: value,

                page: 1

            }));

        }, 500),

    [setParams]);

    return (

        <div className="relative">

            <FaSearch
                className="absolute left-3 top-3 text-gray-400"
            />

            <input

                type="text"

                defaultValue={params.search}

                placeholder="Search employee..."

                onChange={(e) => search(e.target.value)}

                className="w-full rounded-lg border pl-10 pr-4 py-2 focus:ring-2 focus:ring-blue-500"

            />

        </div>

    );

}