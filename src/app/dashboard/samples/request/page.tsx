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
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Dashboard: Request Samples Collection'
};

export default function RequestSamplesPage() {
  return (
    <PageContainer scrollable>
      <div className='space-y-4'>
        <div className='flex items-center justify-between'>
          <Heading
            title='Request Samples Collection'
            description='Schedule a phlebotomy sample collection appointment'
          />
        </div>
        <Separator />

        <Card className='max-w-2xl'>
          <CardHeader>
            <CardTitle>Collection Request Form</CardTitle>
            <CardDescription>
              Fill out this form to request a samples collection appointment
            </CardDescription>
          </CardHeader>
          <CardContent className='space-y-4'>
            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='firstName'>First Name</Label>
                <Input id='firstName' placeholder='Enter first name' />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='lastName'>Last Name</Label>
                <Input id='lastName' placeholder='Enter last name' />
              </div>
            </div>

            <div className='space-y-2'>
              <Label htmlFor='email'>Email</Label>
              <Input
                id='email'
                type='email'
                placeholder='Enter email address'
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='phone'>Phone Number</Label>
              <Input id='phone' placeholder='Enter phone number' />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='address'>Collection Address</Label>
              <Textarea
                id='address'
                placeholder='Enter full address for sample collection'
              />
            </div>

            <div className='grid grid-cols-2 gap-4'>
              <div className='space-y-2'>
                <Label htmlFor='preferredDate'>Preferred Date</Label>
                <Input id='preferredDate' type='date' />
              </div>
              <div className='space-y-2'>
                <Label htmlFor='preferredTime'>Preferred Time</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder='Select time' />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value='morning'>
                      Morning (8AM - 12PM)
                    </SelectItem>
                    <SelectItem value='afternoon'>
                      Afternoon (12PM - 5PM)
                    </SelectItem>
                    <SelectItem value='evening'>Evening (5PM - 8PM)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className='space-y-2'>
              <Label htmlFor='testType'>Type of Tests</Label>
              <Textarea
                id='testType'
                placeholder='Specify the type of blood tests or samples needed'
              />
            </div>

            <div className='space-y-2'>
              <Label htmlFor='specialInstructions'>Special Instructions</Label>
              <Textarea
                id='specialInstructions'
                placeholder='Any special instructions or requirements (optional)'
              />
            </div>

            <Button className='w-full'>Submit Collection Request</Button>
          </CardContent>
        </Card>
      </div>
    </PageContainer>
  );
}
