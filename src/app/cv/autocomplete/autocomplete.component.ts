import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { rxResource, toObservable, toSignal } from "@angular/core/rxjs-interop";
import { FormsModule } from "@angular/forms";
import { RouterLink, RouterOutlet } from "@angular/router";
import { debounceTime, distinctUntilChanged, map } from "rxjs";
import { Cv } from "../model/cv";
import { CvService } from "../services/cv.service";
import { ItemComponent } from "../item/item.component";

@Component({
  selector: "app-autocomplete",
  templateUrl: "./autocomplete.component.html",
  styleUrls: ["./autocomplete.component.css"],
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, RouterLink, RouterOutlet, ItemComponent],
})
export class AutocompleteComponent {
  private readonly cvService = inject(CvService);

  protected readonly search = signal("");

  private readonly debouncedSearch = toSignal(
    toObservable(this.search).pipe(
      map((value) => value.trim()),
      debounceTime(300),
      distinctUntilChanged(),
    ),
    { initialValue: "" },
  );

  protected readonly cvsResource = rxResource<Cv[], string | undefined>({
    params: () => this.debouncedSearch() || undefined,
    stream: ({ params: name }) => this.cvService.selectByName(name),
    defaultValue: [],
  });
}