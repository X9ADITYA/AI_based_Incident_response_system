import { useState } from 'react'
import { UserPlus } from 'lucide-react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { useAssessments } from '@/hooks/useAssessments'
import { useInviteCandidate } from '@/hooks/useCandidates'
import { toast } from '@/hooks/use-toast'

interface Props {
  open: boolean
  onClose: () => void
}

export function InviteCandidateModal({ open, onClose }: Props) {
  const assessments = useAssessments({ page: 1, pageSize: 100 })
  const invite = useInviteCandidate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [assessmentId, setAssessmentId] = useState('')

  const reset = () => {
    setName('')
    setEmail('')
    setAssessmentId('')
  }

  const handleSubmit = async () => {
    try {
      await invite.mutateAsync({ name, email, assessmentId })
      toast({ title: 'Invitation sent', description: `${name.trim()} was invited successfully.` })
      reset()
      onClose()
    } catch (error) {
      toast({
        title: 'Could not invite candidate',
        description: error instanceof Error ? error.message : 'Please try again.',
        variant: 'destructive',
      })
    }
  }

  return (
    <Dialog open={open} onOpenChange={(isOpen) => { if (!isOpen) onClose() }}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <UserPlus className="h-5 w-5 text-primary" /> Invite Candidate
          </DialogTitle>
          <DialogDescription>Add a candidate to an assessment.</DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-2">
          <div className="space-y-1.5">
            <Label htmlFor="candidate-name">Name</Label>
            <Input id="candidate-name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Candidate name" />
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="candidate-email">Email</Label>
            <Input id="candidate-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="candidate@company.com" />
          </div>
          <div className="space-y-1.5">
            <Label>Assessment</Label>
            <Select value={assessmentId} onValueChange={setAssessmentId}>
              <SelectTrigger><SelectValue placeholder="Select assessment" /></SelectTrigger>
              <SelectContent>
                {assessments.data?.data.map((assessment) => (
                  <SelectItem key={assessment.id} value={assessment.id}>{assessment.title}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit} loading={invite.isPending}>Send Invitation</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
