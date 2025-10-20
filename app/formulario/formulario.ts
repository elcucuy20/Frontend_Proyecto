import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';


@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ ReactiveFormsModule, FormsModule],
  templateUrl: './formulario.html'
})
export class FormularioComponent {
  miFormulario: FormGroup;

  constructor(private fb: FormBuilder) {
    this.miFormulario = this.fb.group({
      nombre: ['', Validators.required],
      correo: ['', [Validators.required, Validators.email]],
      edad: ['', [Validators.required, Validators.min(18)]]
    });
  }

  onSubmit() {
    console.log(this.miFormulario.value);
  }
onSubmit2() {
  console.log(this.miFormulario.value);
}

}
