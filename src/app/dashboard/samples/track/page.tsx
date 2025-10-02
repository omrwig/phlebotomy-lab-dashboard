import PageContainer from '@/components/layout/page-container';
import { Heading } from '@/components/ui/heading';
import { Separator } from '@/components/ui/separator';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard: Track My Samples'
};

export default function TrackSamplesPage() {
  // Mock sample tracking data
  const samples = [
    {
      id: 'SAM-001',
      patientName: 'John Doe',
      collectionDate: '2024-01-15',
      testType: 'Complete Blood Count (CBC)',
      status: 'Results Available',
      location: 'Lab Station A'
    },
    {
      id: 'SAM-002',
      patientName: 'Jane Smith',
      collectionDate: '2024-01-16',
      testType: 'Lipid Panel',
      status: 'In Processing',
      location: 'Lab Station B'
    },
    {
      id: 'SAM-003',
      patientName: 'Bob Johnson',
      collectionDate: '2024-01-17',
      testType: 'Glucose Test',
      status: 'Sample Received',
      location: 'Intake Desk'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Results Available':
        return 'bg-green-100 text-green-800';
      case 'In Processing':
        return 'bg-yellow-100 text-yellow-800';
      case 'Sample Received':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <PageContainer scrollable>
      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <Heading
            title='Track My Samples'
            description='Monitor the status of your laboratory samples'
          />
        </div>
        <Separator />

        {/* Search Bar */}
        <Card>
          <CardContent className='pt-6'>
            <div className='flex gap-2'>
              <div className='relative flex-1'>
                <Search className='absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 transform text-gray-400' />
                <Input
                  className='pl-10'
                  placeholder='Search by Sample ID, Patient Name, or Test Type...'
                />
              </div>
              <Button>Search</Button>
            </div>
          </CardContent>
        </Card>

        {/* Sample Cards */}
        <div className='grid gap-4'>
          {samples.map((sample) => (
            <Card key={sample.id}>
              <CardHeader>
                <div className='flex items-center justify-between'>
                  <div>
                    <CardTitle className='text-lg'>
                      Sample {sample.id}
                    </CardTitle>
                    <CardDescription>
                      Patient: {sample.patientName} • Collected:{' '}
                      {sample.collectionDate}
                    </CardDescription>
                  </div>
                  <Badge className={getStatusColor(sample.status)}>
                    {sample.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className='grid grid-cols-1 gap-4 md:grid-cols-2'>
                  <div>
                    <div className='text-sm font-medium text-gray-500'>
                      Test Type
                    </div>
                    <div className='text-sm'>{sample.testType}</div>
                  </div>
                  <div>
                    <div className='text-sm font-medium text-gray-500'>
                      Current Location
                    </div>
                    <div className='text-sm'>{sample.location}</div>
                  </div>
                </div>
                <div className='mt-4 flex gap-2'>
                  <Button variant='outline' size='sm'>
                    View Details
                  </Button>
                  {sample.status === 'Results Available' && (
                    <Button size='sm'>Download Results</Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
