"use strict";
var __esDecorate = (this && this.__esDecorate) || function (ctor, descriptorIn, decorators, contextIn, initializers, extraInitializers) {
    function accept(f) { if (f !== void 0 && typeof f !== "function") throw new TypeError("Function expected"); return f; }
    var kind = contextIn.kind, key = kind === "getter" ? "get" : kind === "setter" ? "set" : "value";
    var target = !descriptorIn && ctor ? contextIn["static"] ? ctor : ctor.prototype : null;
    var descriptor = descriptorIn || (target ? Object.getOwnPropertyDescriptor(target, contextIn.name) : {});
    var _, done = false;
    for (var i = decorators.length - 1; i >= 0; i--) {
        var context = {};
        for (var p in contextIn) context[p] = p === "access" ? {} : contextIn[p];
        for (var p in contextIn.access) context.access[p] = contextIn.access[p];
        context.addInitializer = function (f) { if (done) throw new TypeError("Cannot add initializers after decoration has completed"); extraInitializers.push(accept(f || null)); };
        var result = (0, decorators[i])(kind === "accessor" ? { get: descriptor.get, set: descriptor.set } : descriptor[key], context);
        if (kind === "accessor") {
            if (result === void 0) continue;
            if (result === null || typeof result !== "object") throw new TypeError("Object expected");
            if (_ = accept(result.get)) descriptor.get = _;
            if (_ = accept(result.set)) descriptor.set = _;
            if (_ = accept(result.init)) initializers.unshift(_);
        }
        else if (_ = accept(result)) {
            if (kind === "field") initializers.unshift(_);
            else descriptor[key] = _;
        }
    }
    if (target) Object.defineProperty(target, contextIn.name, descriptor);
    done = true;
};
var __runInitializers = (this && this.__runInitializers) || function (thisArg, initializers, value) {
    var useValue = arguments.length > 2;
    for (var i = 0; i < initializers.length; i++) {
        value = useValue ? initializers[i].call(thisArg, value) : initializers[i].call(thisArg);
    }
    return useValue ? value : void 0;
};
var __setFunctionName = (this && this.__setFunctionName) || function (f, name, prefix) {
    if (typeof name === "symbol") name = name.description ? "[".concat(name.description, "]") : "";
    return Object.defineProperty(f, "name", { configurable: true, value: prefix ? "".concat(prefix, " ", name) : name });
};
var __spreadArray = (this && this.__spreadArray) || function (to, from, pack) {
    if (pack || arguments.length === 2) for (var i = 0, l = from.length, ar; i < l; i++) {
        if (ar || !(i in from)) {
            if (!ar) ar = Array.prototype.slice.call(from, 0, i);
            ar[i] = from[i];
        }
    }
    return to.concat(ar || Array.prototype.slice.call(from));
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppComponent = void 0;
var core_1 = require("@angular/core");
var common_1 = require("@angular/common");
var forms_1 = require("@angular/forms");
var AppComponent = function () {
    var _classDecorators = [(0, core_1.Component)({
            selector: 'app-root',
            standalone: true,
            imports: [common_1.CommonModule, forms_1.FormsModule],
            template: "\n    <h1>Gestion des t\u00E2ches</h1>\n\n    <!-- 6. Interpolation : nombre total de t\u00E2ches -->\n    <p>Total des t\u00E2ches : {{ tasks.length }}</p>\n\n    <!-- 3. Two-way binding : champ d'ajout -->\n    <input\n      type=\"text\"\n      [(ngModel)]=\"newTitle\"\n      placeholder=\"Nouvelle t\u00E2che...\"\n    />\n\n    <!-- 7. Property binding [disabled] + 8. Event binding (click) -->\n    <button\n      [disabled]=\"newTitle.trim() === ''\"\n      (click)=\"addTask()\">\n      Ajouter\n    </button>\n\n    <!-- 4. Two-way binding : champ de filtre -->\n    <input\n      type=\"text\"\n      [(ngModel)]=\"filterText\"\n      placeholder=\"Filtrer par titre...\"\n    />\n\n    <!-- Affichage de la liste filtr\u00E9e -->\n    <ul>\n      <li *ngFor=\"let task of filteredTasks()\">\n        {{ task.id }} \u2014 {{ task.titre }} [{{ task.priorite }}]\n        <span *ngIf=\"task.completed\"> \u2713</span>\n      </li>\n    </ul>\n  "
        })];
    var _classDescriptor;
    var _classExtraInitializers = [];
    var _classThis;
    var AppComponent = _classThis = /** @class */ (function () {
        function AppComponent_1() {
            // ── 2. Tableau de tâches prédéfinies ─────────────────────────────
            this.tasks = [
                { id: 1, titre: 'Créer le projet Angular', completed: true, priorite: 'high' },
                { id: 2, titre: 'Implémenter les bindings', completed: false, priorite: 'medium' },
                { id: 3, titre: 'Rédiger la documentation', completed: false, priorite: 'low' },
            ];
            // ── 3. Propriété liée au champ d'ajout ───────────────────────────
            this.newTitle = '';
            // ── 4. Propriété liée au champ de filtre ─────────────────────────
            this.filterText = '';
            this.nextId = 4;
        }
        // ── 5. Méthode addTask ───────────────────────────────────────────
        AppComponent_1.prototype.addTask = function () {
            if (this.newTitle.trim() === '')
                return;
            this.tasks = __spreadArray(__spreadArray([], this.tasks, true), [
                {
                    id: this.nextId++,
                    titre: this.newTitle.trim(),
                    completed: false,
                    priorite: 'medium'
                }
            ], false);
            this.newTitle = '';
        };
        // ── Méthode de filtrage ──────────────────────────────────────────
        AppComponent_1.prototype.filteredTasks = function () {
            var _this = this;
            if (!this.filterText.trim())
                return this.tasks;
            return this.tasks.filter(function (t) {
                return t.titre.toLowerCase().includes(_this.filterText.toLowerCase());
            });
        };
        return AppComponent_1;
    }());
    __setFunctionName(_classThis, "AppComponent");
    (function () {
        var _metadata = typeof Symbol === "function" && Symbol.metadata ? Object.create(null) : void 0;
        __esDecorate(null, _classDescriptor = { value: _classThis }, _classDecorators, { kind: "class", name: _classThis.name, metadata: _metadata }, null, _classExtraInitializers);
        AppComponent = _classThis = _classDescriptor.value;
        if (_metadata) Object.defineProperty(_classThis, Symbol.metadata, { enumerable: true, configurable: true, writable: true, value: _metadata });
        __runInitializers(_classThis, _classExtraInitializers);
    })();
    return AppComponent = _classThis;
}();
exports.AppComponent = AppComponent;
