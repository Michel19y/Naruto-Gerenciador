"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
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
var firebase_1 = require("../services/firebase");
// Coleções do app
var colecoes = [
    "pontos_guilda",
    "pontos_lua",
    "pontos_sol",
    "treino_sobrevivencia",
    "pontos_mensal",
];
// Função para calcular custo para upar até 5 estrelas
function calcularCustoPara5Estrelas(ninja) {
    var custoTotal = 0;
    var fragmentos = ninja.fragmentos_atual;
    var preco = ninja.preco;
    // Fragmentos necessários por upgrade: índice 0 = 2⭐→3⭐, 1 = 3⭐→4⭐, 2 = 4⭐→5⭐
    var fragNecessariosPorEstrela = [50, 100, 200];
    for (var estrelas = ninja.estrelas; estrelas < 5; estrelas++) {
        var fragNecessarios = fragNecessariosPorEstrela[estrelas - 2] || 0;
        var faltando = Math.max(fragNecessarios - fragmentos, 0);
        custoTotal += faltando * preco;
        fragmentos = 0; // reinicia fragmentos após upar
    }
    return custoTotal;
}
function gerarRelatorioNinjas() {
    return __awaiter(this, void 0, void 0, function () {
        var relatorio, _i, colecoes_1, col, snapshot, ninjas, maisFortes, maisBaratos, maisCaros, proximosDeUpar, relampagos, custoTotalColecao;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    relatorio = {};
                    _i = 0, colecoes_1 = colecoes;
                    _a.label = 1;
                case 1:
                    if (!(_i < colecoes_1.length)) return [3 /*break*/, 4];
                    col = colecoes_1[_i];
                    return [4 /*yield*/, (0, firebase_1.getDocs)((0, firebase_1.collection)(firebase_1.db, col))];
                case 2:
                    snapshot = _a.sent();
                    ninjas = snapshot.docs.map(function (doc) {
                        var data = doc.data();
                        var custoTotal = calcularCustoPara5Estrelas(data);
                        var faltando = data.fragmentos_total - data.fragmentos_atual;
                        // Coloca 'id' depois do spread para não ser sobrescrito
                        return __assign(__assign({}, data), { faltando: faltando, custoTotal: custoTotal, id: doc.id });
                    });
                    if (ninjas.length === 0) {
                        relatorio[col] = {
                            totalNinjas: 0,
                            fragmentosAcumulados: 0,
                            fragmentosFaltando: 0,
                            maisFortes: [],
                            maisBaratos: [],
                            maisCaros: [],
                            proximosDeUpar: [],
                            relampagos: [],
                            custoTotal: 0,
                        };
                        return [3 /*break*/, 3];
                    }
                    maisFortes = __spreadArray([], ninjas, true).sort(function (a, b) { return b.estrelas - a.estrelas; }).slice(0, 3);
                    maisBaratos = __spreadArray([], ninjas, true).sort(function (a, b) { return a.custoTotal - b.custoTotal; }).slice(0, 3);
                    maisCaros = __spreadArray([], ninjas, true).sort(function (a, b) { return b.custoTotal - a.custoTotal; }).slice(0, 3);
                    proximosDeUpar = __spreadArray([], ninjas, true).sort(function (a, b) { return a.faltando - b.faltando; });
                    relampagos = ninjas.filter(function (n) { return n.elemento === "Relâmpago"; });
                    custoTotalColecao = ninjas.reduce(function (acc, n) { return acc + n.custoTotal; }, 0);
                    relatorio[col] = {
                        totalNinjas: ninjas.length,
                        fragmentosAcumulados: ninjas.reduce(function (acc, n) { return acc + n.fragmentos_atual; }, 0),
                        fragmentosFaltando: ninjas.reduce(function (acc, n) { return acc + n.faltando; }, 0),
                        maisFortes: maisFortes,
                        maisBaratos: maisBaratos,
                        maisCaros: maisCaros,
                        proximosDeUpar: proximosDeUpar,
                        relampagos: relampagos,
                        custoTotal: custoTotalColecao,
                    };
                    _a.label = 3;
                case 3:
                    _i++;
                    return [3 /*break*/, 1];
                case 4: return [2 /*return*/, relatorio];
            }
        });
    });
}
// Exemplo de uso
(function () { return __awaiter(void 0, void 0, void 0, function () {
    var resultado, col, _a, totalNinjas, custoTotal, totalGeral, error_1;
    return __generator(this, function (_b) {
        switch (_b.label) {
            case 0:
                _b.trys.push([0, 2, , 3]);
                return [4 /*yield*/, gerarRelatorioNinjas()];
            case 1:
                resultado = _b.sent();
                console.log("Relatório completo:");
                console.log(JSON.stringify(resultado, null, 2));
                console.log("\nResumo de quanto vai custar upar tudo:");
                for (col in resultado) {
                    _a = resultado[col], totalNinjas = _a.totalNinjas, custoTotal = _a.custoTotal;
                    console.log("".concat(col.toUpperCase(), ":"));
                    console.log("  Total de ninjas: ".concat(totalNinjas));
                    console.log("  Custo total para upar todos: ".concat(custoTotal));
                }
                totalGeral = Object.values(resultado).reduce(function (acc, c) { return acc + c.custoTotal; }, 0);
                console.log("\nCusto total para upar TODOS os ninjas do banco: ".concat(totalGeral));
                return [3 /*break*/, 3];
            case 2:
                error_1 = _b.sent();
                console.error("Erro ao gerar relatório:", error_1);
                return [3 /*break*/, 3];
            case 3: return [2 /*return*/];
        }
    });
}); })();
