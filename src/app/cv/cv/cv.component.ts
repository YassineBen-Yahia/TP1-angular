import { Component, ChangeDetectionStrategy, computed, inject } from "@angular/core";
import { EmbaucheService } from "../services/embauche.service";
import { LoggerService } from "../../services/logger.service";
import { ToastrService } from "ngx-toastr";
import { CvService } from "../services/cv.service";
import { ListComponent } from "../list/list.component";
import { CvCardComponent } from "../cv-card/cv-card.component";
import { EmbaucheComponent } from "../embauche/embauche.component";
import { UpperCasePipe, DatePipe } from "@angular/common";
@Component({
    selector: "app-cv",
    templateUrl: "./cv.component.html",
    styleUrls: ["./cv.component.css"],
    changeDetection: ChangeDetectionStrategy.OnPush,
    imports: [ListComponent, CvCardComponent, EmbaucheComponent, UpperCasePipe, DatePipe]
})
export class CvComponent {
  private readonly logger = inject(LoggerService);
  private readonly toastr = inject(ToastrService);
  private readonly cvService = inject(CvService);
  private readonly embaucheService = inject(EmbaucheService);

  readonly cvs = this.cvService.cvs;
  readonly selectedCv = this.cvService.selectedCv;
  readonly hasEmbauchees = computed(
    () => this.embaucheService.embauchees().length > 0
  );
  readonly date = new Date();

  constructor() {
    this.cvService.loadCvs();
    this.logger.logger("je suis le cvComponent");
    this.toastr.info("Bienvenu dans notre CvTech");
  }
}
