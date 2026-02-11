import { useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Download, Search } from 'lucide-react';
import { exportToCSV } from '../../utils/csv';
import type { Registration } from '../../backend';

interface RegistrationsTableProps {
  registrations: Registration[];
}

export default function RegistrationsTable({ registrations }: RegistrationsTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filteredRegistrations = useMemo(() => {
    return registrations.filter((reg) => {
      const matchesSearch =
        searchTerm === '' ||
        reg.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.emailAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
        reg.phoneNumber.includes(searchTerm);

      const regDate = new Date(Number(reg.timestamp) / 1000000);
      const matchesDateFrom = !dateFrom || regDate >= new Date(dateFrom);
      const matchesDateTo = !dateTo || regDate <= new Date(dateTo);

      return matchesSearch && matchesDateFrom && matchesDateTo;
    });
  }, [registrations, searchTerm, dateFrom, dateTo]);

  const handleExport = () => {
    const data = filteredRegistrations.map((r) => ({
      ID: r.id.toString(),
      'Full Name': r.fullName,
      'Date of Birth': r.dateOfBirth,
      Phone: r.phoneNumber,
      Email: r.emailAddress,
      Occupation: r.occupation,
      Salary: r.salary,
      Date: new Date(Number(r.timestamp) / 1000000).toLocaleString(),
    }));
    exportToCSV(data, 'registrations');
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search by name, email, or phone..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Input
          type="date"
          value={dateFrom}
          onChange={(e) => setDateFrom(e.target.value)}
          placeholder="From date"
          className="w-full md:w-40"
        />
        <Input
          type="date"
          value={dateTo}
          onChange={(e) => setDateTo(e.target.value)}
          placeholder="To date"
          className="w-full md:w-40"
        />
        <Button onClick={handleExport} variant="outline" className="w-full md:w-auto">
          <Download className="mr-2 h-4 w-4" />
          Export CSV
        </Button>
      </div>

      <div className="border rounded-lg overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>DOB</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Occupation</TableHead>
              <TableHead>Salary</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredRegistrations.length === 0 ? (
              <TableRow>
                <TableCell colSpan={7} className="text-center text-muted-foreground py-8">
                  No registrations found
                </TableCell>
              </TableRow>
            ) : (
              filteredRegistrations.map((reg) => (
                <TableRow key={reg.id.toString()}>
                  <TableCell className="font-medium">{reg.fullName}</TableCell>
                  <TableCell>{reg.dateOfBirth}</TableCell>
                  <TableCell>{reg.phoneNumber}</TableCell>
                  <TableCell>{reg.emailAddress}</TableCell>
                  <TableCell>{reg.occupation}</TableCell>
                  <TableCell>{reg.salary}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {new Date(Number(reg.timestamp) / 1000000).toLocaleDateString()}
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
