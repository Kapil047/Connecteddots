import { Component } from '@angular/core';
import { TracibilityService } from '../services/tracibility.service';
import { firstValueFrom } from 'rxjs';
import { MatDialog } from '@angular/material/dialog';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';

@Component({
  selector: 'app-add-process',
  templateUrl: './add-process.component.html',
  styleUrl: './add-process.component.css'
})
export class AddProcessComponent {
  processes:any=[]
  valuesForm:FormGroup = this.fb.group({
    name: new FormControl(""),
    process: new FormControl(""),
    type: new FormControl("manufacturer"),
  })
  constructor(private tracibilityService:TracibilityService,
    private fb:FormBuilder,
    private dialog:MatDialog)
  {

  }
  async ngOnInit() {
    this.processes = await firstValueFrom( this.tracibilityService.getProcess())  
    console.log(this.processes);
  }

  
}
