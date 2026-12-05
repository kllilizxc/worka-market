import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export function KindSelect({value,onChange}:{value:'core'|'admin';onChange:(value:'core'|'admin')=>void}) {
  return <Select value={value} onValueChange={value=>onChange(value==='admin'?'admin':'core')}>
    <SelectTrigger className="w-full min-h-10" aria-label="专注类别"><SelectValue /></SelectTrigger>
    <SelectContent><SelectItem value="core">核心推进</SelectItem><SelectItem value="admin">琐事消耗</SelectItem></SelectContent>
  </Select>;
}

export function Open({onClick,children}:{onClick:()=>void;children:React.ReactNode}) {
  return <Button variant="outline" size="sm" className="min-h-10" onClick={event=>{event.stopPropagation();onClick();}}>{children}</Button>;
}
