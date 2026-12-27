let edit = { f: { kana: {}, box: {} ,box2:{}}, temp: {}, t: [] };
let etem = {};
edit.f.kana.cre = () => {
    if (data2.length == 0) return [];
    etem.i1 = [];
    for (let i = 0; i < data2.length; i++) {
        if ("sta3" in data2[i]) etem.i1.push(data2[i].sta3[0][0], data2[i].line);
        else if (isNaN(data2[i].line) == false && typeof data2[i].sta[0][6] == "number" && data2[i].sta[0][6].toString().length > 5) etem.i1.push(data2[i].sta[0][6], data2[i].line);
        else etem.i1.push(data2[i].sta[0][0], data2[i].line);
    } if ("sta3" in data2.at(-1)) etem.i1.push(data2.at(-1).sta3.at(-1)[0]);
    else if (isNaN(data2.at(-1).line) == false && typeof data2.at(-1).sta.at(-1)[6] == "number" && data2.at(-1).sta[0][6].toString().length > 5) etem.i1.push(data2.at(-1).sta.at(-1)[6]);
    else etem.i1.push(data2.at(-1).sta.at(-1)[0]);
    return etem.i1;
};
edit.f.box.open = () => {
    document.getElementById("editbox").style.display = "inline";
    try {
        setting.f.close();
    } catch (e) {
        console.error(e);
    } edit.t = edit.d = edit.f.kana.cre();
    if (edit.t.length == 0) {
        document.getElementById("editbox3").innerHTML = "経路が未入力です。";
        return false;
    } etem.dom = [];
    for (let i = 0; i < edit.t.length - 1; i++) {
        etem.t2 = "";
        if (i > 1) {
            if (edit.t[i - 1] in sta.kana) {
                etem.t3 = sta.kana[edit.t[i - 1]].sta.filter(e => Array.isArray(e[3]) && e[3].includes(edit.t[i + 1]));
                if (etem.t3.length > 1) etem.t2 = `<select id="editselect${i}" onchange="edit.f.change(${i})">${[...Array(etem.t3.length)].map((_, ir) => `<option value="${etem.t3[ir][0]}"${edit.f.sameselect(etem.t3[ir][0], edit.t[i])}>${etem.t3[ir][1]}</option>`).join("")}</select>`;
            } else {
                etem.t3 = sta.skana[edit.t[i - 1]].sta.filter(e => Array.isArray(e[3]) && e[3].includes(edit.t[i + 1]));
                if (etem.t3.length > 1) etem.t2 = `<select id="editselect${i}" onchange="edit.f.change(${i})">${[...Array(etem.t3.length)].map((_, ir) => {if (typeof etem.t3[ir][6] == "number" && etem.t3[ir][6].toString().length > 5) {return `<option value="${etem.t3[ir][6]}"${edit.f.sameselect(etem.t3[ir][6], edit.t[i])}>${etem.t3[ir][1]}</option>`} else {return `<option value="${etem.t3[ir][0]}"${edit.f.sameselect(etem.t3[ir][0], edit.t[i])}>${etem.t3[ir][1]}</option>`}}).join("")}</select>`;
            }
        } if (edit.t[i + 1] in sta.kana) {
            if (etem.t2.length == 0) etem.dom.push(`<div>${sta.kana[edit.t[i + 1]].sta.find(e => e[0] == edit.t[i])[1]}</div>`);
            else etem.dom.push(`<div>${etem.t2}</div>`);
            etem.dom.push(`<div>${sta.kana[edit.t[i + 1]].name2}</div>`);
        } else {
            if (etem.t2.length == 0) etem.dom.push(`<div>${sta.skana[edit.t[i + 1]].sta.find(e => e[0] == edit.t[i] || (e[6].toString().length > 5 && e[6] == edit.t[i]))[1]}</div>`);
            else etem.dom.push(`<div>${etem.t2}</div>`);
            etem.dom.push(`<div>${sta.skana[edit.t[i + 1]].name2}</div>`);
        } i++;
    } if (edit.t.at(-2) in sta.kana) etem.dom.push(`<div>${sta.kana[edit.t.at(-2)].sta.find(e => e[0] == edit.t.at(-1))[1]}</div>`);
    else etem.dom.push(`<div>${sta.skana[edit.t.at(-2)].sta.find(e => e[0] == edit.t.at(-1) || (e[6].toString().length > 5 && e[6] == edit.t.at(-1)))[1]}</div>`);
    document.getElementById("editbox3").innerHTML = etem.dom.join("");
    hosei.f.save();
}; edit.f.box.close = () => {
    if (document.getElementById("editbox_checkbox").checked || confirm("更新を反映しますか？")) {
        edit.f.reflect();
    } else if (!confirm("この画面を本当に終了しますか？")) return false;
    document.getElementById("editbox").style.display = "none";
}; edit.f.change = (v) => {
    edit.d[v] = document.getElementById(`editselect${v}`).options[document.getElementById(`editselect${v}`).selectedIndex].value;
}; edit.f.sameselect = (v, v2) => {
    if (v == v2) return " selected";
    else return "";
}; edit.f.reflect = () => {
    if (data2.length == 0) return false;
    analy.f(data2[0].sta[0][0], data2.at(-1).sta.at(-1)[0], edit.d.slice(1, -1).join("-"), 0, false, false);
    hosei.f.load();  
}; let data2b = []; 
edit.f.kana.sp = (v) => {
    if (v == void 0) v = [];
    else if (!Array.isArray(v)) v = JSON.parse(v);
    etem.k1 = [[(data2b[0].sta[0][6] ?? 0).toString().length >= 6 ? data2b[0].sta[0][6] : data2b[0].sta[0][0]]];
    etem.kn = 0;
    for (let i = 0;i < data2b.length;i++) {
        etem.k1[etem.k1.length - 1].push(data2b[i].line);
        for (let i2 = 0;i2 < data2b[i].sta.length;i2++) {
            if (data2b[i].sta[i2][0] == v[etem.kn] || (data2b[i].line.typec() == 2 && data2b[i].sta.at(-1)[6].toString().length >= 6 && data2b[i].sta[i2][6] == v[etem.kn])) {
                if (i == 0 && i2 == 0) etem.k1 = [[]];
                etem.k1[etem.k1.length - 1].push(v[etem.kn]);
                if (data2b[i].sta.length - 1 == i2) etem.k1.push([]);
                else etem.k1.push([v[etem.kn],data2b[i].line]);
                etem.kn++;
            }
        } etem.k1[etem.k1.length - 1].push((data2b[i].line.typec() == 2 && data2b[i].sta.at(-1)[6].toString().length >= 6) ? data2b[i].sta.at(-1)[6] : data2b[i].sta.at(-1)[0]);
    } //if (etem.k1.at(-1).at(-1) == v.at(-1)) etem.k1[etem.k1.length - 1].push(v.at(-1));
    console.log(etem.k1);
    return etem.k1;
}; edit.f.kana.ins = (v) => {
    if (v == void 0) {
        if (data2.length == 0) {
            alert("経路が未入力です。");
            return false;
        } else v = [(data2[0].sta[0][6] ?? 0).toString().length >= 6 ? data2[0].sta[0][6] : data2[0].sta[0][0],(data2.at(-1).sta.at(-1)[6] ?? 0).toString().length >= 6 ? data2.at(-1).sta.at(-1)[6] : data2.at(-1).sta.at(-1)[0]];
    } else if (!Array.isArray(v)) v = JSON.parse(v);
    edit.f.kana.sp([v[0],v[1]]);
    if (etem.k1.length == 1) {
        etem.k1.unshift([]);
        etem.k1.push([]);
    } else if (etem.k1.length == 2) etem.k1.push([]);
    else if (etem.k1.length != 3) console.log("長さが３ではないのでエラー吐く可能性が高いっぽい？");
    etem.k1[1] = edit.f.kana.cre();
    etem.k2 = etem.k1[0].slice(0,-1).concat(...etem.k1[1],...etem.k1[2].slice(1));
    etem.k3 = [etem.k2[0]];
    for (let i = 1;i < etem.k2.length - 1;i++) {
        //console.log(i,etem.k2[i]);
        if (etem.k2[i] == etem.k2[i + 2]) {
            etem.k3.push(etem.k2[i]);
            if (i + 4 < etem.k2.length && etem.k2[i] == etem.k2[i + 4]) i += 4;
            else i += 2;
        } else etem.k3.push(etem.k2[i]);
    } etem.k3.push(etem.k2.at(-1));
    try {
        analy.f(etem.k3[0], etem.k3.at(-1), etem.k3.slice(1, -1).join("-"), 0, false, false);
        edit.f.box2.close();
    } catch (e) {
        console.error(e);
        alert("正常に挿入することができませんでした。");
    }
}; edit.f.kana.daback = () => {
    if (data2.length == 0) {
        alert("経路が未入力です。");
        return false;
    } data2b = JSON.parse(JSON.stringify(data2));
    edit.d2b = {code:analy.cre()};
    edit.d2b.ki = exp.keiyu(edit.d2b.code).join('•');
    if (edit.d2b.ki == "") edit.d2b.ki = "ー";
    document.getElementById("nek1").innerHTML = data2b[0].sta[0][1];
    document.getElementById("nek2").innerHTML = data2b.at(-1).sta.at(-1)[1];
    document.getElementById("nek3").innerHTML = edit.d2b.ki;
    edit.f.box2.close();
}; edit.f.kana.daback_load = () => {
    analy.f(data2b[0].sta[0][0],data2b.at(-1).sta.at(-1)[0],edit.d2b.code.join("-"),0);
    edit.f.box2.close();
};
edit.f.box2.open = () => {
    document.getElementById("edit2box").style.display = "inline";
}; edit.f.box2.close = () => {
    document.getElementById("edit2box").style.display = "none";
}; edit.f.box2.openclose = () => {
    if (document.getElementById("edit2box").style.display == "inline") document.getElementById("edit2box").style.display = "none";
    else document.getElementById("edit2box").style.display = "inline";
}
let j = {f:{},t:{},l:[],c:{}};
j.c.t = [
    [910106,910127],
    [800613,800666],
    [610116,610147],
    [910127,910106],
    [440101,441003]
]
j.f.cre = () => {
    if (data2.length == 0) {
        console.log("経路を入力してください。");
        return false;
    }  
    j.l = [];
    j.t.d3 = JSON.parse(JSON.stringify(data3));
    j.t.d32 = [...new Array(j.t.d3.length)].map((_,ir) => j.t.d3[ir][0]);
    j.t.k70i = -1;
    j.shsc = [];
    if (temp.c.k70.length == 0);
    else if (temp.c.k70[0][3] != void 0) j.t.k70i = 0;
    else if (temp.c.k70.length > 1 && temp.c.k70[1][3] != void 0) j.t.k70i = 1;
    jfor: for (let i = 0;i < data2.length;i++) {
        //console.log(JSON.parse(JSON.stringify(j.l)));
        if (data2[i].line == "オオサ2") {
            if (data2[i]?.hkana != void 0){
                if (i > 0 && data2[i - 1].line == "カンサ") {
                    if (/^620506$|^620832$/.test(data2[i].sta[0][0]) && /^620506$|^620832$/.test(j.l.at(-1)[0])) {
                        j.l.pop();
                        //if (/^610130$|^61050[1-7]$/.test(data2[i].sta.at(-1)[0])) j.l.push([620831]);
                    }
                } if (i + 1 < data2.length && data2[i + 1].line == "カンサ") {
                    if (/^620506$|^620832$/.test(data2[i].sta.at(-1)[0])) {
                        //if (/^610130$|^61050[1-7]$/.test(data2[i].sta[0][0])) j.l.push([620831]);
                        continue;
                    }
                } 
            } else {
                if (data2[i].sta[0][0] == 610130) {
                    if (/^620832$|^620506$|^620831$/.test(data2[i].sta.at(-1)[0])) {
                        j.t.osai = data3.findIndex(e => e[0] == 620831);
                        if (j.t.osai > 2 && data3[j.t.osai - 2][0] == 620832) {
                            if (j.t.osai == data3.length - 1 || data3[j.t.osai + 1][0] == 610506) { //610506は寺田町
                               j.l.push([610501]); //(環)福島 
                            } else j.l.push([620832]); //今宮
                            j.t.osai2 = data2.findIndex(e => e.sta.some(e => e[0] == 620831));
                            if (data2[j.t.osai2].line == "オオサ2") i = j.t.osai2;
                            else i = j.t.osai2 - 1;
                            continue;
                        }
                    }
                } else if (data2[i].sta.at(-1)[0] == 610130) {
                    if (/^620832$|^620506$|^620831$/.test(data2[i].sta[0][0])) {
                        j.t.osai = data3.findIndex(e => e[0] == 620831);
                        if (j.t.osai + 2 < data3.length && data3[j.t.osai + 2][0] == 620832) {
                            j.t.osai2 = data2.findIndex(e => e.sta.some(e => e[0] == 620831));
                            if (j.l.length > 0 && j.l.at(-1)[0] == 620506) j.l.pop();
                            if (j.l.length > 0 && j.l.at(-1)[0] == 620831 && data2[j.t.osai2].line == "カンサ") j.l.pop();
                            if (j.l.length > 0 && j.l.at(-1)[0] != 620832) j.l.push([620832]);
                            if (j.t.osai == data3.length - 1 || data3[j.t.osai - 1][0] == 610506) { //610506は寺田町
                               if (j.l.length > 0 && j.l.at(-1)[0] == 620832) j.l.pop();
                               j.l.push([610501]); //(環)福島 
                            } else j.l.push([620832]); //今宮
                            if (i < data2.length - 1) j.l.push([610130]);
                            continue;
                        }
                    }
                }
                if (i > 0 && data2[i - 1].line == "カンサ") {
                    if (/^620506$|^620831$/.test(data2[i].sta[0][0]) && /^620506$|^620831$/.test(j.l.at(-1)[0])) {
                        j.l.pop();
                        if (/^610130$|^61050[1-7]$/.test(data2[i].sta.at(-1)[0])) j.l.push([620832]);
                    }
                } else if (/^610130$|^61050[1-7]$/.test(data2[i].sta.at(-1)[0]) && /^620506$|^620831$/.test(data2[i].sta[0][0])) j.l.push([620832]);
                if (i + 1 < data2.length && data2[i + 1].line == "カンサ") {
                    if (/^620506$|^620831$/.test(data2[i].sta.at(-1)[0])) {
                        if (/^610130$|^61050[1-7]$/.test(data2[i].sta[0][0])) j.l.push([620832]);
                        continue;
                    }
                } else if (/^610130$|^61050[1-7]$/.test(data2[i].sta[0][0]) && /^620506$|^620831$/.test(data2[i].sta.at(-1)[0])) j.l.push([620832]);
            }
        } else if (data2[i].line == "ヨサン9") {
            if (i > 0 && /^701455$|^701481$/.test(data2[i - 1].sta.at(-2)[0]) && /^701486$|^701464$/.test(j.l.at(-1)[0])) j.l.pop();
            if (i + 1 < data2.length && /^701455$|^701481$/.test(data2[i + 1].sta[1][0])) continue;    
        }
        else if (data2[i]?.hkana != void 0) {
            if (i > 0 && data2[i].hkana == data2[i - 1].line) j.l.pop();
            if (i + 1 < data2.length && data2[i].hkana == data2[i + 1].line) {
                //console.log(data2[i].sta.at(-1)[0],temp.c.k70?.[j.t.k70i]?.[0][0]);
                /*if (j.t.k70i >= 0 && j.t.k70i < temp.c.k70.length && data2[i].sta.at(-1)[0] == temp.c.k70[j.t.k70i][0][0]);
                else*/ continue;
            }
        } else if (sta.tj[data2[i].line] != void 0) {
            if (data2[i].sta.length == sta.kana[data2[i].line].sta.length) {
                j.l.push([sta.tj[data2[i].line]]);
            }
        } else if (sta.shinka.includes(data2[i].line)) {
            for (let i3 = 0;i3 < temp.c.t2.length;i3++) {
                if (temp.c.t2[i3]) {
                    if (i3 == 4 && temp.c.flag[7] && j.t.k70i >= 0 && j.t.k70i < temp.c.k70.length) continue;
                    else if (j.c.t[i3][0] == data2[i].sta[0][0] && j.c.t[i3][1] == data2[i].sta[1][0]) {
                        if (j.l.length > 0 && j.l.at(-1)[0] == j.c.t[i3][0]) j.l[j.l.length - 1] = [j.c.t[i3][1]];
                        else j.l.push([j.c.t[i3][1]]);
                        if (i3 == 4) j.l.splice(j.l.length - 1,0,[440501]);
                        break;
                    }
                }
            }
            if (data2[i].line == "シンカ") {
                j.t.shk = [/^4401(01|06|45|26|31)$/.test(data2[i].sta[0][0]),/^4401(01|06|45|26|31)$/.test(data2[i].sta.at(-1)[0])];
                if (i == 0 && j.t.shk[0] && !(data2[i].sta[0][0] == 440131 && !j.t.shk[1])) j.l.push(data2[i].sta[0]);
                if (j.t.shk[0] && !j.t.shk[1] && data2[i].sta[0][0] != 440131) {
                    j.l.push([440131]);
                    j.shsc.push([data2[i].sta[0][0],440131]);
                }
            }
            j.t.m = (data2[i].sta.at(-1)[4] - data2[i].sta[0][4] > 0) ? true : false;
            for (let i3 = 1;i3 < temp.c.t.length;i3++) {
                if (temp.c.tt[i3]) {
                    if (temp.c.t[i3][9][0] == data2[i].sta[0][0] && temp.c.t[i3][9][1] == data2[i].sta[1][0]) {
                        if (j.l.length > 0 && j.l.at(-1)[0] == temp.c.t[i3][9][0]) j.l[j.l.length - 1] = [temp.c.t[i3][9][1]];
                        else j.l.push([temp.c.t[i3][9][1]]);
                        break;
                    }
                }
            } 
            j.t.i5 = sta.bk.find(e => e[3].includes(data2[i].sta[0][0]));
            console.log(j.t.i5);
            if (!Array.isArray(j.t.i5));
            else if (j.t.i5[3].length == 1 || (j.t.i5[3].length > 0 && ((j.t.i5[3][0] == data2[i].sta[0][0] && data2[i].sta[1][0] == j.t.i5[0]) || (j.t.i5[3][1] == data2[i].sta[0][0] && data2[i].sta[1][0] == j.t.i5[1])))) j.l.push(data2[i].sta[1]);
            else if (data2[i].sta.length > 1 && j.t.i5[3].length > 0 && ((j.t.i5[3][0] == data2[i].sta[0][0] && data2[i].sta[2][0] == j.t.i5[1]) || (j.t.i5[3][1] == data2[i].sta[0][0] && data2[i].sta[2][0] == j.t.i5[0]))) j.l.push(data2[i].sta[2]);
            for (let i2 = 1;i2 < data2[i].sta.length;i2++) {
                //if (i2 < data2.length - 1 && data2[i].sta[i2][0] == 610156) j.l.push([610145]);
                if (data2[i].sta[i2 - 1][0] == 301215 && data2[i].sta[i2][0] == 301131) j.l.push([301219],[301129]);
                else if (data2[i].sta[i2 - 1][0] == 301131 && data2[i].sta[i2][0] == 301215) j.l.push([301129],[301219]);
                else if ((data2[i].sta[i2 - 1][0] == 800656 && data2[i].sta[i2][0] == 910106) || (data2[i].sta[i2 - 1][0] == 910106 && data2[i].sta[i2][0] == 800656)) j.l.push([910103]);
                if (i2 < 2) continue;
                j.t.isj = sta.shjk.find(e => ((e[0] == data2[i].sta[i2 - 2][0] && e[1] == data2[i].sta[i2][0]) || (e[1] == data2[i].sta[i2 - 2][0] && e[0] == data2[i].sta[i2][0])));
                //if (Array.isArray(j.t.isj)) j.l.push([j.t.isj[2]]);
                j.t.i1 = "";
                j.t.isj2 = true;
                if (i2 - 2 == 0) j.t.i1 = sta.bk.find(e => ((e[0] == data2[i].sta[i2 - 2][0] && e[1] == data2[i].sta[i2][0]) || (e[1] == data2[i].sta[i2 - 2][0] && e[0] == data2[i].sta[i2][0]))) ?? "";
                if (i2 - 3 == 0 && j.t.i1 == "") j.t.i1 = sta.bk.find(e => ((e[0] == data2[i].sta[i2 - 3][0] && e[1] == data2[i].sta[i2][0]) || (e[1] == data2[i].sta[i2 - 3][0] && e[0] == data2[i].sta[i2][0]))) ?? "";
                if (i2 == data2[i].sta.length - 1 && j.t.i1 == "") j.t.i1 = sta.bk.find(e => ((e[0] == data2[i].sta[i2 - 2][0] && e[1] == data2[i].sta[i2][0]) || (e[1] == data2[i].sta[i2 - 2][0] && e[0] == data2[i].sta[i2][0]) || (i2 > 2 && e[0] == data2[i].sta[i2 - 3][0] && e[1] == data2[i].sta[i2][0]) || (i2 > 2 && e[1] == data2[i].sta[i2 - 3][0] && e[0] == data2[i].sta[i2][0]))) ?? "";
                //console.log(JSON.parse(JSON.stringify(j.t.i1)));
                if (Array.isArray(j.t.i1)) {
                    j.t.i2 = [sta.kana[j.t.i1[2]].sta.findIndex(e => e[0] == j.t.i1[0]),sta.kana[j.t.i1[2]].sta.findIndex(e => e[0] == j.t.i1[1])];
                    j.t.i3 = JSON.parse(JSON.stringify(sta.kana[j.t.i1[2]].sta)).slice(j.t.i2[0] + 1,j.t.i2[1]);
                    j.t.i4 = [...new Array(j.t.i3.length)].map((_,ir) => j.t.i3[ir][0]);
                    if (j.t.i1[0] == 610155) j.t.i4.push(610130,610608);
                    j.t.d33 = [];
                    if (i > 0 && (data2[i].sta[0][0] == j.t.i1[0] || data2[i].sta[0][0] == j.t.i1[1])) j.t.d33.push(...[...new Array(data2[i - 1].sta.length)].map((_,ir) => data2[i - 1].sta[ir][0]));
                    if (i < data2.length - 1 && (data2[i].sta.at(-1)[0] == j.t.i1[0] || data2[i].sta.at(-1)[0] == j.t.i1[1])) j.t.d33.push(...[...new Array(data2[i + 1].sta.length)].map((_,ir) => data2[i + 1].sta[ir][0]));
                    if (getIsDuplicate(j.t.d33,j.t.i4).length > 0) {
                        if (data2[i].sta[0][0] == j.t.i1[0] || data2[i].sta[0][0] == j.t.i1[1]);
                        else j.l.push([(j.t.m) ? j.t.i1[0] : j.t.i1[1]]);
                        j.l.push(data2[i].sta[i2 - 1]);
                        if (i2 == data2[i].sta.length - 1);
                        else j.l.push(data2[i].sta[i2]);
                        j.t.isj2 = false;
                    } //console.log(JSON.parse(JSON.stringify(j.t.d33)),[...j.t.i4]);
                    //console.log(...getIsDuplicate(j.t.d33,j.t.i4))
                }
                if (j.t.isj2 && Array.isArray(j.t.isj)) j.l.push([j.t.isj[2]]);
            } for (let i3 = 1;i3 < temp.c.t.length;i3++) {
                if (temp.c.tt[i3]) {
                    if (temp.c.t[i3][9][0] == data2[i].sta.at(-1)[0] && temp.c.t[i3][9][1] == data2[i].sta.at(-2)[0]) {
                        j.l.push([temp.c.t[i3][9][1]]);
                        continue jfor;
                    }
                }
            } for (let i3 = 0;i3 < temp.c.t2.length;i3++) {
                if (temp.c.t2[i3]) {
                    if (i3 == 4 && temp.c.flag[7] && j.t.k70i >= 0 && j.t.k70i < temp.c.k70.length) continue;
                    else if (j.c.t[i3][0] == data2[i].sta.at(-1)[0] && j.c.t[i3][1] == data2[i].sta.at(-2)[0]) {
                        j.l.push([j.c.t[i3][1]]);
                        if (i3 == 4) j.l.push([440501]);
                        continue jfor;
                    }
                }
            }
            if (data2[i].line == "シンカ") {
                if (!j.t.shk[0] && j.t.shk[1] && data2[i].sta.at(-1)[0] != 440131) {
                    j.l.push([440131]);
                    j.shsc.push([440131,data2[i].sta.at(-1)[0]]);
                } else if (j.t.shk[0] && j.t.shk[1]) j.shsc.push([data2[i].sta[0][0],data2[i].sta.at(-1)[0]]);
                if (i == data2.length - 1 && j.t.shk[1] && !(data2[i].sta.at(-1)[0] == 440131 && !j.t.shk[0])) j.l.push(data2[i].sta.at(-1));
            }
            j.t.i5 = sta.bk.find(e => e[3].includes(data2[i].sta.at(-1)[0]));
            console.log(j.t.i5);
            if (!Array.isArray(j.t.i5));
            else if (j.t.i5[3].length == 1 || (j.t.i5[3].length > 0 && ((j.t.i5[3][0] == data2[i].sta.at(-1)[0] && data2[i].sta.at(-2)[0] == j.t.i5[0]) || (j.t.i5[3][1] == data2[i].sta.at(-1)[0] && data2[i].sta.at(-2)[0] == j.t.i5[1])))) j.l.push(data2[i].sta.at(-2));
            else if (data2[i].sta.length > 1 && j.t.i5[3].length > 0 && ((j.t.i5[3][0] == data2[i].sta.at(-1)[0] && data2[i].sta.at(-3)[0] == j.t.i5[1]) || (j.t.i5[3][1] == data2[i].sta.at(-1)[0] && data2[i].sta.at(-3)[0] == j.t.i5[0]))) j.l.push(data2[i].sta.at(-3));
        } else if (data2[i].line == "オサヒ") {
            if (i > 1 && data2[i - 2].line == "オサヒ" && data2[i - 1].line == "カタマ");
            else if (i > 0 && data2[i - 1].line == "カタマ" && /^6109(17|18)$/.test(data2[i].sta[1][0])) j.l.pop();
            for (let i2 = 1;i2 < data2[i].sta.length - 1;i2++) {
                if (sta.ke2[data2[i].line].includes(data2[i].sta[i2][0])) j.l.push([data2[i].sta[i2][0]]);
            } if (i + 2 < data2.length && data2[i + 2].line == "オサヒ" && data2[i + 1].line == "カタマ");
            else if (i + 1 < data2.length && data2[i + 1].line == "カタマ" && /^6109(17|18)$/.test(data2[i].sta.at(-2)[0])) continue;
        } else if (Array.isArray(sta.ke2[data2[i].line])) {
            if (i > 0 && sta.ssc?.[data2[i].line]?.[data2[i].sta[1][0]] == data2[i - 1].sta.at(-2)[0]) j.l.pop();
            for (let i2 = 1;i2 < data2[i].sta.length - 1;i2++) {
                if (sta.ke2[data2[i].line].includes(data2[i].sta[i2][0])) j.l.push([data2[i].sta[i2][0]]);
            }
            if (i < data2.length - 1 && sta.ssc?.[data2[i].line]?.[data2[i].sta.at(-2)[0]] == data2[i + 1].sta[1][0]) continue;
        } else if (data2[i].line == "オウウ") {
            if ((data2[i].sta[0][0] == 231017 && /^220895$|^211066$/.test(data2[i].sta.at(-1)[0])) || (data2[i].sta.at(-1)[0] == 231017 && /^220895$|^211066$/.test(data2[i].sta[0][0]))) j.l.push([220810]);
        } else if (data2[i].line == "シヨハ") {
            if (temp.c.tt[0] && i > 1 && /^トホシ$|^シヨシ$|^ホクシ$/.test(data2[i - 2].line) && data2[i - 1].line == "トウホ" && data2[i - 1].sta.at(-1)[0] == 441003) {
                j.l[j.l.length - 2] = [441010];
            } if (data2[i].sta.length == sta.kana[data2[i].line].sta.length) j.l.push([421116]);
            if (temp.c.tt[0] && i > 1 && /^トホシ$|^シヨシ$|^ホクシ$/.test(data2[i - 2].line) && data2[i - 1].line == "トウホ" && data2[i - 1].sta.at(-1)[0] == 441003) {
                j.l.push([441010]);
                j.t.k70i++;
                i++;
                continue;
            }
        } else if (data2[i].line == "ナリタ") {
            j.t.sai = data2[i].sta.findIndex(e => e[0] == 430302);
            if (j.t.sai < 1 || j.t.sai == data2[i].sta.length - 1);
            else {
                if (data2[i].sta.at(-1)[0] == 431222 && data2[i].sta[0][0] == 431236) j.l.push([430326]);
                j.l.push([430302]);
                if (data2[i].sta[0][0] == 431222 && data2[i].sta.at(-1)[0] == 431236) j.l.push([430326]);
            }
        } else if (data2[i].line == "トウホ2") {
            if (i > 0 && ((data2[i].sta[0][0] == 441010 && data2[i - 1].line == "トウホ" && data2[i - 1].sta.at(-2)[0] == 441011 && j.l.length > 0 && j.l.at(-1)[0] == 441010) || (data2[i].sta[0][0] == 441006 && data2[i - 1].line == "ヤマテ2" && data2[i - 1].sta.at(-2)[0] == 441021 && j.l.length > 0 && j.l.at(-1)[0] == 441006))) j.l.pop();
            if (i + 1 < data2.length && ((data2[i].sta.at(-1)[0] == 441010 && data2[i + 1].line == "トウホ" && data2[i + 1].sta[1][0] == 441011) || (data2[i].sta.at(-1)[0] == 441006 && data2[i + 1].line == "ヤマテ2" && data2[i + 1].sta[1][0] == 441021))) continue;  
        } else if (data2[i].line == "ヤマテ2") {
            if (i > 0 && ((data2[i].sta[0][0] == 441005 && data2[i].sta[1][0] == 441021 && data2[i - 1].line == "トウホ" && data2[i - 1].sta.at(-2)[0] == 441004 && j.l.length > 0 && j.l.at(-1)[0] == 441005) || (data2[i].sta[0][0] == 441006 && data2[i].sta[1][0] == 441021 && data2[i - 1].line == "トウホ2" && data2[i - 1].sta.at(-2)[0] == 441007 && j.l.length > 0 && j.l.at(-1)[0] == 441006))) j.l.pop();
            if (i + 1 < data2.length && ((data2[i].sta.at(-1)[0] == 441005 && data2[i].sta.at(-2)[0] == 441021 && data2[i + 1].line == "トウホ" && data2[i + 1].sta[1][0] == 441004) || (data2[i].sta.at(-1)[0] == 441006 && data2[i + 1].line == "ヤマテ2" && data2[i + 1].sta[1][0] == 441007))) continue;  
        } else if (data2[i].line == "トウホ") {
            if (temp.c.sh69.oku != -1 && data2[i].sta.some(e => e[0] == 441031)) {
                if (data2[i].sta.at(-1)[4] - data2[i].sta[0][4] > 0) {
                    if (data2[i].sta[0][0] != 441005) j.l.push([441005]);
                    j.l.push([441031]);
                    if (data2[i].sta.at(-1)[0] != 441010) j.l.push([441010]);
                } else {
                    if (data2[i].sta[0][0] != 441010) j.l.push([441010]);
                    j.l.push([441031]);
                    if (data2[i].sta.at(-1)[0] != 441005) j.l.push([441005]);
                }
            } else {
                if (i == 0 && data2[i].sta[0][0] == 441031 && /^441010$|^441005$/.test(data2[i].sta[1][0]) && data2[i].sta.length > 2) j.l.push(data2[i].sta[1]);
                else if (i == data2.length - 1 && data2[i].sta.at(-1)[0] == 441031 && /^441010$|^441005$/.test(data2[i].sta.at(-2)[0]) && data2[i].sta.length > 2) j.l.push(data2[i].sta.at(-2));
            }
        }
        else if (data2[i].line == "カント") {
            if (data2[i].sta.length == sta.kana[data2[i].line].sta.length) {
                if ((i > 0 && /^800624$|^800636$/.test(data2[i - 1].sta.at(-1)[0])) || (i + 1 < data2.length && /^800624$|^800636$/.test(data2[i + 1].sta[1][0]))) j.l.push([801801]);
                else {
                    if (i > 0) j.l.pop();
                    if (i + 1 < data2.length) continue;
                }
            }
        }
        else if (data2[i].line == "ニツホ") {
            if (i > 0 && j.l.length > 0 && j.l[0][0] == 910106) {
                if (data2[i].sta.at(-1)[0] == 910107) {
                    j.l.pop();
                    continue;
                } else j.l[j.l.length - 1] = [910107];
                if (data2[i].sta.at(-1)[0] == 940125) j.l.push([920527]);
            } else if (data2[i].sta[0][0] == 910106) {
                if (data2[i].sta.at(-1)[0] != 910107) j.l.push([910107]);
                if (data2[i].sta.at(-1)[0] == 940125) j.l.push([920527]);
            } else if (data2[i].sta[0][0] == 910107 && data2[i].sta.at(-1)[0] == 940125) j.l.push([920527]);
            else if (data2[i].sta[0][0] == 940125) {
                if (data2[i].sta.at(-1)[0] == 910107) j.l.push([920527]);
                else if (data2[i].sta.at(-1)[0] == 910106) {
                    j.l.push([920527],[910107]);
                    if (i + 1 < data2.length && data2[i + 1].line == "カコシ") continue;
                }
            } else if (data2[i].sta.at(-1)[0] == 910106) {
                if (data2[i].sta[0][0] == 910107) {
                    j.l.pop();
                } else {
                    j.l.push([920527],[910107]);
                    if (i + 1 < data2.length && data2[i + 1].line == "カコシ") continue;
                }
            }
        } else if (data2[i].line == "2504") {
            if ((data2[i].sta[0][0] == 5461246 && data2[i].sta.at(-1)[0] == 5461208) || (data2[i].sta.at(-1)[0] == 5461246 && data2[i].sta[0][0] == 5461208)) j.l.push([5461209]);
        } else if (data2[i].line == "2200") {
            if ((data2[i].sta[0][0] == 5491101 && data2[i].sta.at(-1)[0] == 5491137) || (data2[i].sta.at(-1)[0] == 5491101 && data2[i].sta[0][0] == 5491137)) j.l.push([5491121]);
        }

        if (j.t.k70i >= 0 && j.t.k70i < temp.c.k70.length && data2[i].sta.some(e => e[0] == temp.c.k70[j.t.k70i][0][0])) {
            j.t.k70i2 = data2.findIndex(e2 => e2.sta.some(e => e[0] == temp.c.k70[j.t.k70i][1][0]));
            if (data2[j.t.k70i2].sta.at(-1)[0] == temp.c.k70[j.t.k70i][1][0]) j.t.k70i2++;
            j.t.i6 = data.k70[temp.c.k70[j.t.k70i][3]];
            j.t.re = (j.t.i6[0] == temp.c.k70[j.t.k70i][1][0]) ? true : false;
            if ((j.t.re == false && data2[i].line == j.t.i6[3][0]) || (j.t.re && data2[i].line == j.t.i6[3].at(-1)));
            else if (j.l.length > 0 && j.l.at(-1)[0] == temp.c.k70[j.t.k70i][0][0]);
            else if (/^トホシ$|^シヨシ$|^ホクシ$/.test(data2[i].line) && /^44(2207|010[16])$/.test(temp.c.k70[j.t.k70i][1][0])) {
                if (temp.c.k70[j.t.k70i][1][0] == 442207) j.l.push([441010],[442203],[442207]);
                else if (data2[i].sta.at(-1)[0] == 441003) j.l.push([441003],[440101])
                else j.l.push([440101]);
                i = j.t.k70i2 - 1;
                j.t.k70i++;
                continue;
            } else j.l.push([temp.c.k70[j.t.k70i][0][0]]);
            if (/^トホシ$|^シヨシ$|^ホクシ$/.test(data2[j.t.k70i2].line) && /^44(2207|010[16])$/.test(temp.c.k70[j.t.k70i][0][0])) {
                if (temp.c.k70[j.t.k70i][0][0] == 442207 && (j.l.length == 0 || j.l.at(-1)[0] != 442207)) j.l.push([442207]);
                else if (j.l.length == 0 || /^44010[16]$/.test(j.l.at(-1)[0])) j.l.push([440101]);
                if (temp.c.k70[j.t.k70i][0][0] == 442207) j.l.push([442203],[441010]);
                else if (data2[j.t.k70i2].sta[0][0] == 441003) j.l.push([441003]);
                i = j.t.k70i2 - 1;
                j.t.k70i++;
                continue;
            }
            j.t.i7 = j.t.i6[3].filter(e => typeof e == "number");
            if (j.t.re) j.t.i7 = j.t.i7.reverse();
            if (j.t.i7.length > 0) j.l.push(...[...new Array(j.t.i7.length)].map((_,ir) => [j.t.i7[ir]]));
            
            if ((j.t.re && data2[j.t.k70i2].line == j.t.i6[3][0] && data2[j.t.k70i2].sta.at(-1)[0] != temp.c.k70[j.t.k70i][1][0]) || (j.t.re == false && data2[j.t.k70i2].line == j.t.i6[3].at(-1) && data2[j.t.k70i2].sta.at(-1)[0] != temp.c.k70[j.t.k70i][1][0])) console.log(444);
            else j.l.push([temp.c.k70[j.t.k70i][1][0]]);
            console.log(j.t.k70i2,j.l.at(-1))
            if (data2?.[j.t.k70i2]?.hkana != void 0) {
                if (j.t.k70i2 > 0 && data2[j.t.k70i2].hkana == (j.t.re ? j.t.i6[3][0] : j.t.i6[3].at(-1))) j.l.pop();
                if (j.t.k70i2 + 1 < data2.length && data2[j.t.k70i2].hkana == data2[j.t.k70i2 + 1].line);
                else j.l.push(data2[j.t.k70i2].sta.at(-1));
                j.t.k70i2++;
            }
            j.t.k70i++;
            i = j.t.k70i2 - 1;
            continue;
            //if (j.l.at(-1)[])
        }
        if (i == data2.length - 1);
        else if (j.l.length > 0 && data2[i].sta.at(-1)[0] == j.l.at(-1)[0]);
        else if (data2[i].line.typec() == 2 && data2[i + 1].line.typec() != 2) j.l.push(data2[i + 1].sta[0]);
        else j.l.push(data2[i].sta.at(-1));    
    } 
    j.t.fc = [(temp.sf[0][2] > 11) ? [] : j.t.d32.slice(0,j.t.d32.findIndex(e => e == ((temp.sf[0][2] == 3) ? temp.c.city[2][2] : temp.c.city[0][2])) + 1),(temp.sf[1][2] > 11) ? [] : j.t.d32.slice(j.t.d32.findIndex(e => e == ((temp.sf[1][2] == 3) ? temp.c.city[3][2] : temp.c.city[1][2])),j.t.d32.length)];
    j.t.fc2 = [...j.t.fc[0],...j.t.fc[1]];
    j.l2 = [];
    if (j.l.length > 0 && j.l[0][0] == data2[0].sta[0][0]) j.l.shift();
    if (j.l.length > 0 && j.l.at(-1)[0] == data2.at(-1).sta.at(-1)[0]) j.l.pop();
    for (let i = 0;i < j.l.length;i++) {
        if (j.t.fc2.includes(j.l[i][0])) continue;
        else if (j.l2.length > 0 && j.l2.at(-1)[0] == j.l[i][0]) continue;
        else {
            if (j.l[i].length == 1) j.l[i] = auto.f.stc(j.l[i][0]);
            j.l2.push(j.l[i]);
        }
    } if (temp.sf[0][2] == 2) {
        if (j.shsc.length > 0 && temp.c.city[0][2] == 440106 && /^44010[16]$/.test(j.shsc[0][0])) j.l2.unshift(auto.f.stc(440101));
    } else if (temp.sf[0][2] == 4) {
        if (j.shsc.length > 0 && temp.c.city[0][2] == 440145 && /^440145$/.test(j.shsc[0][0])) j.l2.unshift(auto.f.stc(440145));
    } 
    else if (temp.sf[0][2] == 7){ 
        if (temp.c.city[0][2] == 620827 && j.l2[0][0] == 530116) j.l2.unshift(auto.f.stc(530819));
        else if (temp.c.city[0][2] == 610917 && j.l2[0][0] == 620815) j.l2.unshift(auto.f.stc(610922));
    } else if (temp.sf[0][2] == 12) {
        if (/^6101(30|55)$/.test(j.l2[0][0])) j.l2.shift(); 
    } else if (temp.sf[0][2] == 3) {
        if (temp.c.city[2][2] == 442203) j.l2.unshift(auto.f.stc(442501)); //とりあえず、板橋を追加しとく
        else if (j.shsc.length > 0 && temp.c.city[2][2] == 440106 && /^44010[16]$/.test(j.shsc[0][0])) j.l2.unshift(auto.f.stc(440101));
    }
    if (temp.sf[1][2] == 2) {
        if (j.shsc.length > 0 && temp.c.city[1][2] == 440106 && /^44010[16]$/.test(j.shsc.at(-1)[1])) j.l2.push(auto.f.stc(440101));
    } else if (temp.sf[1][2] == 4) {
        if (j.shsc.length > 0 && temp.c.city[1][2] == 440145 && /^440145$/.test(j.shsc.at(-1)[1])) j.l2.push(auto.f.stc(440145));
    } else if (temp.sf[1][2] == 7){ 
        if (temp.c.city[1][2] == 620827 && j.l2.at(-1)[0] == 530116) j.l2.push(auto.f.stc(530819));
        else if (temp.c.city[1][2] == 610917 && j.l2.at(-1)[0] == 620815) j.l2.push(auto.f.stc(610922));
    } else if (temp.sf[1][2] == 12) {
        if (/^6101(30|55)$/.test(j.l2.at(-1)[0])) j.l2.pop(); 
    } else if (temp.sf[1][2] == 3) {
        if (temp.c.city[3][2] == 442203) j.l2.push(auto.f.stc(442501)); //とりあえず、板橋を追加しとく
        if (j.shsc.length > 0 && temp.c.city[3][2] == 440106 && /^44010[16]$/.test(j.shsc.at(-1)[1])) j.l2.push(auto.f.stc(440101));
    }
    j.l3 = [];
    jfl1:for (let i = 0;i < j.l2.length;i++) {
        jfl2:for (let i2 = 0;i2 < sta.sc.length;i2++) {
            if (i + sta.sc[i2].length < j.l2.length + 1 && sta.sc[i2].join("-") == [...new Array(sta.sc[i2].length)].map((_,ir) => j.l2[i + ir][0]).join("-")) {
                j.l3.push(j.l2.slice(i,i + sta.sc[i2].length));
                i += sta.sc[i2].length - 1;
                continue jfl1;
            } else if (i + sta.sc[i2].length < j.l2.length  + 1 && sta.sc[i2].toReversed().join("-") == [...new Array(sta.sc[i2].length)].map((_,ir) => j.l2[i + ir][0]).join("-")) {
                j.l3.push(j.l2.slice(i,i + sta.sc[i2].length));
                i += sta.sc[i2].length - 1;
                continue jfl1;
            }
        } 
        if (i < j.l2.length - 1 && j.shsc.length > 0 && j.shsc[0][0] == j.l2[i][0] && j.shsc[0][1] == j.l2[i + 1][0]) {
            j.shsc.shift();
            j.l3.push([j.l2[i],j.l2[i + 1]]);
            i++;
        } else j.l3.push([j.l2[i]]);
    }
    return j.l3;
};
j.f.cre2 = () => {
    try {
    j.f.cre();
    j.t.tx = [...new Array(j.l3.length)].map((_,ir) => (ir + 1).toString() + "." + [...new Array(j.l3[ir].length)].map((_2,ir2) => (j.l3[ir][ir2][0] == 5491121) ? "BRT駅" : j.l3[ir][ir2][1]).join("＋"));
    return "接続駅符号数：" + j.l3.length + "<br>" + j.t.tx.join("<br>");
    } catch (e) {
        console.error(e);
        return "生成に失敗しました。";
    }
}

sta.shjk = [
    [610155,610609,610145],
    [930121,930144,930143],
    [940102,940125,940114],

    [441003,411407,441018],
    [411430,411231,411416],
    //[301215,301131,]
    [411430,410201,411416],
    [300201,540201,541482],

    //[912046,912024,912813],
    [912813,912032,912024]
]
sta.ke2 = {
    "センセ":[231035],
    "シヨエ":[301219],
    "シンエ":[301129],
    "ソウフ":[431203],
    //"ナリタ":[430302],
    "ヤマテ2":[441006],
    "サンヨ":[800658],
    "キセイ":[622091],
    "オサヒ":[610917,610918],
    "ワカヤ":[621805],
    "カコシ":[910118],
    "オオム":[912810],

    "ヨサン":[701486,701504,701501,701464],

    "セキシソ":[110411,110438,122535],
    "ウチウソ":[140129,130326,130126],
    "ヒサセソ":[651608,701410]
}
sta.ssc = {
    "ヒサセソ":{
        "701409":701411,
        "651607":651609
    },"セキシソ":{
        "110437":110469,
        "121853":121803
    },"ウチウソ":{
        "130125":130127
    }
}
sta.tj = {
    //"ムロラ":,
    "ハコタ2":140155,
    "コノウ":221932,
    "エチコ":301816,
    "トウホ4":441085,
    "ヒンカ":440176,
    "ウチホ":431521,
    "チユト2":510517,
    "ネキシ":442410,
    "コテン":521410,
    "サクラ":621701,
    "アコウ":611103,
    "クレ":801515,
    "ウヘ":802015,
    "チクホ":913214,
    "ナカサ2":912028,
};

sta.sc = [
    //新函館関連
    [140106,140108], //大沼

    [140106,140129,130326,130126,120108,121801,122535],//長万部、沼ノ端、白石、旭川、新旭川、網走
    [140106,140129,130326,130126,120108,121801],//長万部、沼ノ端、白石、旭川、新旭川
    [140106,140129,130326,130126,130123],//長万部、沼ノ端、白石、桑園
    [140106,140129,130326,130126,120108],//長万部、沼ノ端、白石、旭川
    [140106,140129,130326,131414,110411,110438],//長万部、沼ノ端、南千歳、新得、東釧路
    [140106,140129,130326,131414,110411],//長万部、沼ノ端、南千歳、新得
    [140106,140129,130326,131414,130126],//長万部、沼ノ端、南千歳、白石
    [140106,140129,130326,130126],//長万部、沼ノ端、白石
    [140106,140129,130326,131414],//長万部、沼ノ端、南千歳
    [140106,140129,130325],//長万部、苫小牧
    [140106,140129,130313],//長万部、東室蘭,
    [140106,140129],//長万部
    [140106,130126,131414,110411],//白石、南千歳、新得
    [140106,130126,131414],//白石、南千歳
    [140106,130126],//白石
    [140106,130123],//桑園
    [140106,130133],//岩見沢
    [140106,130141],//滝川
    [140106,120108,121801], //旭川、新旭川
    [140106,120108],//旭川

    [220855,300306],//秋田、新発田
    [300334,300306],
    [300312,300306],
    [301129,301131,301185],//宮内、長岡、燕三条
    [301129,301131],//宮内、長岡

    [430302,430326],//成田、香取

    [220844,220828,230145],//横手、新庄、小牛田
    [220844,220828],//横手、新庄
    [220812,220828],//羽前千歳、新庄
    [220811,229812],//北山形、羽前千歳
    //四国関連、最初の2個は茶屋町、宇多津
    [651608,701410,701476],//北宇和島
    [651608,701410,701486,701504,701501,701464,701476],//向井原、内子、新谷、伊予大洲、北宇和島
    [651608,701410,701486,701504,701501,701464],//向井原、内子、新谷、伊予大洲
    [651608,701410,701486,701504,701501],//向井原、内子、新谷
    [651608,701410,701486,701504],//向井原、内子
    [651608,701410,701486],//向井原
    [651608,701410,701413,702308],//多度津、佃
    [651608,701410,701413],//多度津
    [651608,701410,701401,702001],//高松、徳島
    [651608,701410,701401,702002],//高松、佐古
    [651608,701410,701401,701716],//高松、池谷
    [651608,701410,701401],//高松
    [651608,701410],
    //九州
    [910502,912909],//城野、田川後藤寺
    [940511,940201],//都城、吉松
    [912008,912210],//久保田、山本
    [912008,912212],//久保田、唐津
    [912010,912310],//江北、早岐
    [912010,912304,912813],//江北、武雄温泉、新大村
    [912010,912304,912024,912026,912028,912031],//江北、武雄温泉、諫早、喜々津、本川内、浦上
    [912010,912304,912024,912026,912028],//江北、武雄温泉、諫早、喜々津、本川内
    [912010,912304,912024,912026],//江北、武雄温泉、諫早、喜々津
    [912010,912304,912024],//江北、武雄温泉、諫早
    [912010,912304],//江北、武雄温泉
    
         ]