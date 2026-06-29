import { Badge } from "@/components/ui/badge";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";

const BankersTable = ({ vehicles }) => {
    return (
        <div className="h-full bg-white rounded-xl p-5 shadow-sm border">

            <h2 className="text-lg font-bold text-slate-800 text-center mb-4 underline underline-offset-4">
                Banker's Algorithm Table
            </h2>

            <Table>
                <TableHeader>

                    <TableRow>
                        <TableHead rowSpan={2} className="text-center">
                            Process
                        </TableHead>

                        <TableHead colSpan={3} className="text-center">
                            Maximum
                        </TableHead>

                        <TableHead colSpan={3} className="text-center">
                            Allocation
                        </TableHead>

                        <TableHead colSpan={3} className="text-center">
                            Need
                        </TableHead>

                        <TableHead rowSpan={2} className="text-center">
                            Status
                        </TableHead>
                    </TableRow>

                    <TableRow>
                        <TableHead className="text-center">C</TableHead>
                        <TableHead className="text-center">L</TableHead>
                        <TableHead className="text-center">E</TableHead>

                        <TableHead className="text-center">C</TableHead>
                        <TableHead className="text-center">L</TableHead>
                        <TableHead className="text-center">E</TableHead>

                        <TableHead className="text-center">C</TableHead>
                        <TableHead className="text-center">L</TableHead>
                        <TableHead className="text-center">E</TableHead>
                    </TableRow>

                </TableHeader>

                <TableBody>

                    {vehicles.map((vehicle) => (
                        <TableRow key={vehicle.id}>

                            <TableCell className="font-medium">
                                {vehicle.name}
                            </TableCell>

                            {/* Maximum */}
                            <TableCell className="text-center">{vehicle.max.c}</TableCell>
                            <TableCell className="text-center">{vehicle.max.l}</TableCell>
                            <TableCell className="text-center">{vehicle.max.e}</TableCell>

                            {/* Allocation */}
                            <TableCell className="text-center">{vehicle.allocation.c}</TableCell>
                            <TableCell className="text-center">{vehicle.allocation.l}</TableCell>
                            <TableCell className="text-center">{vehicle.allocation.e}</TableCell>

                            {/* Need */}
                            <TableCell className="text-center">{vehicle.need.c}</TableCell>
                            <TableCell className="text-center">{vehicle.need.l}</TableCell>
                            <TableCell className="text-center">{vehicle.need.e}</TableCell>

                            <TableCell className="text-center">
                                <Badge variant="secondary">
                                    {vehicle.status}
                                </Badge>
                            </TableCell>

                        </TableRow>
                    ))}

                </TableBody>
            </Table>

        </div>
    );
};

export default BankersTable;