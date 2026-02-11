import { useState, useMemo } from 'react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Download, Search } from 'lucide-react';
import { exportToCSV } from '../../utils/csv';
import type { ContactEnquiry } from '../../backend';

interface EnquiriesTableProps {
  enquiries: ContactEnquiry[];
}

export default function EnquiriesTable({ enquiries }: EnquiriesTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const filteredEnquiries = useMemo(() => {
    return enquiries.filter((enquiry) => {
      const matchesSearch =
        searchTerm === '' ||
        enquiry.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        enquiry.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        enquiry.phone.includes(searchTerm);

      const enquiryDate = new Date(Number(enquiry.timestamp) / 1000000);
      const matchesDateFrom = !dateFrom || enquiryDate >= new Date(dateFrom);
      const matchesDateTo = !dateTo || enquiryDate <= new Date(dateTo);

      return matchesSearch && matchesDateFrom && matchesDateTo;
    });
  }, [enquiries, searchTerm, dateFrom, dateTo]);

  const handleExport = () => {
    const data = filteredEnquiries.map((e) => ({
      ID: e.id.toString(),
      'Full Name': e.fullName,
      Email: e.email,
      Phone: e.phone,
      Message: e.message,
      Date: new Date(Number(e.timestamp) / 1000000).toLocaleString(),
    }));
    exportToCSV(data, 'contact-enquiries');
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

      <div className="border rounded-lg">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Date</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filteredEnquiries.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} className="text-center text-muted-foreground py-8">
                  No enquiries found
                </TableCell>
              </TableRow>
            ) : (
              filteredEnquiries.map((enquiry) => (
                <TableRow key={enquiry.id.toString()}>
                  <TableCell className="font-medium">{enquiry.fullName}</TableCell>
                  <TableCell>{enquiry.email}</TableCell>
                  <TableCell>{enquiry.phone}</TableCell>
                  <TableCell className="max-w-xs truncate">{enquiry.message}</TableCell>
                  <TableCell className="whitespace-nowrap">
                    {new Date(Number(enquiry.timestamp) / 1000000).toLocaleDateString()}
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
