import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";

export default function TableSkeleton() {

    return (

        <tbody>

            {[...Array(10)].map((_, index) => (

                <tr key={index}>

                    {[...Array(8)].map((_, col) => (

                        <td
                            key={col}
                            className="p-4"
                        >

                            <Skeleton height={20} />

                        </td>

                    ))}

                </tr>

            ))}

        </tbody>

    );

}