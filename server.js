import express from 'express';
import cors from 'cors';
const app = express();
const PORT = process.env.PORT || 3000;

import rateLimit from "express-rate-limit";
// 1分あたり12回
const perMinute = rateLimit({
  windowMs: 60 * 1000,
  max: 12,
  message: {
    error: "429"
  }
});

// 1時間あたり250回
const perHour = rateLimit({
  windowMs: 60 * 60 * 1000,
  max: 250,
  message: {
    error: "429"
  }
});


import { sta,cr,data } from './data.js';
import {tfare,tfaren} from "./tfare.js";
app.use(cors({
  origin: "*",
  methods: ["GET"]
}));
// JSON形式のリクエストボディを解析するための設定
app.use(express.json());
// 大量のクエリパラメータ付きURLを短縮するAPI
app.get("/sht", async (req, res) => {
    try {
        const longUrl = req.query.url;
        if (!longUrl) {
            return res.status(400).json({
                error: "need url param"
            });
        }
        // URL をパースしてドメインチェック
    let parsed;
    try {
      parsed = new URL(longUrl);
    } catch {
      return res.status(400).json({
        error: "400",
        time: new Date().toISOString()
      });
    }

    if (parsed.hostname !== "tatebori.static.jp") {
      return res.status(400).json({
        error: "400"
      });
    }
        // URLを安全にエンコード（大量のクエリパラメータ対応）
        const encoded = encodeURIComponent(longUrl);
        // x.gd API
        const api = `https://xgd.io/V1/shorten?url=${encoded}&key=a676a79bb66746ce2a3f24adc01cbf95`;
        const response = await fetch(api);
        const data = await response.json();
        if (data.shorturl) {
            return res.status(200).json({
                url: data.shorturl
            });
        }
        return res.status(500).json({
            error: data.errormessage || "短縮に失敗しました",
            time: new Date().toISOString()
        });
    } catch (e) {
        console.error(e);
        return res.status(500).json({
            error: "500"
        });
    }
});
let window = {};
let doument = {};
app.get('/f', (req, res) => {
    //analy.f("奥新川","笈川","センサ-トウホ-ハンサ",1);
    try { 
        sets.dst = true;
        sets.k160 = false;
        sets.k16032 = true;
        sets.k70_2 = false;
        if (typeof req.query.k == "string" && req.query.k.length > 0) {
            if (req.query.k[0] == "0") sets.dst = false;
            if (req.query.k?.[1] == "1") sets.k160 = true;
            if (req.query.k?.[2] == "0") sets.k16032 = false;
            if (req.query.k?.[3] == "1") sets.k70_2 = true;
        } sets.tkp = (req.query.tkp === "1") ? true : false;
        settype(req.query.t ?? "0p000111");
        analy.f(req.query.fst,req.query.fin,req.query.kana ?? "",1);
        res.status(200).json(calc4(1));
    } catch (e) {
        console.error(e);
        res.status(500).json({error: e.message,time: new Date().toISOString()});
    }
});
app.get('/code', (req, res) => {
    try {
        res.status(200).json({sta:sc.f(req.query.sta),time: new Date().toISOString()});
    } catch (e) {
        console.error(e);
        res.status(500).json({error: e.message,time: new Date().toISOString()})
    }
});
app.get('/k1572', (req, res) => { //近郊区間内最短経路導出
    try {
        let stas = [req.query.fst,req.query.fin];
        if (req.query.fst.toString().types() != 0) stas[0] = sc.f(req.query.fst,0);
        if (req.query.fin.toString().types() != 0) stas[1] = sc.f(req.query.fin,0);
        console.log(stas);
        if (stas[0].toString().types() == 0 && stas[1].toString().types() == 0) res.status(200).json({...dst(stas[0],stas[1]),time: new Date().toISOString()});
        else res.status(500).json({error:"入力された駅が見つかりません。",time: new Date().toISOString()});
    } catch (e) {
        console.error(e);
        res.status(500).json({error: e.message,time: new Date().toISOString()})
    }
});

app.get('/auto', (req, res) => { //経路自動案内
    res.status(500).json({error: "現在本機能は提供しておりません。",time: new Date().toISOString()});
    /*try {
        auto.r4 = [];
        auto.f.ex3(req.query.fst,req.query.fin,req.query.via || "");
        res.status(200).json({r:auto.r4,time:new Date().toISOString()});
    } catch (e) {
        console.error(e);
        res.status(500).json({error: e.message,time: new Date().toISOString()})
    }*/
});
app.use((req, res) => { //404Error
    res.status(404).json({error: "404 Not Found",time: new Date().toISOString()});
});
// サーバーの起動
app.listen(PORT, () => {
    console.log(`サーバーが起動しました！ URL: http://localhost:${PORT}`);
});
//henkan.js
let henkan = {};
henkan.yure = [//表記ゆれ、愛称
    ["-シンカ-",["-東海道新幹線-","-山陽新幹線-","-東海道・?山陽新幹線-","-東海新幹線-","-東海幹-","-山陽幹-"]],
    ["キユシ",["九州新幹線","九州幹"]],
    ["ニキシ",["西九州新幹線","西九州幹","西九州新幹"]],
    ["-トホシ-",["-東北新幹線-","-東北幹-"]],
    ["ホクシ",["北陸新幹線","北陸幹","長野新幹線","長野行新幹線"]],
    ["-シヨエ2-",["-(上越)?(新幹線|線)?ガ(-|ー)ラ(湯沢)?(新幹線|支線|線)?-","-上越(新幹線|線)?支線-"]],
    ["シヨシ",["上越新幹線","上越幹"]],
    ["キタシ",["北海道新幹線","北海道幹","北海道新幹"]],
    ["-カタシ-",["-山形新?幹線?-"]],
    ["-サツシ-",["-札沼線-","-(JR)?学園都市線-"]],
    ["-ハチノ-",["-八戸線-"]],
    ["-ハナワ-",["-花輪線?-","-十和田八幡平四季彩ライン-"]],
    ["シノノ",["篠ノ井線","篠井線"]],
    ["トウホ2",["東北本線2","東北線?2"]],
    ["トウホ3",["東北本線3","東北線?3","東北岩切線","利府支線","利府線","岩切線"]],
    ["トウホア",["東北線赤羽","東北線4赤羽","東北本線赤羽","東北本線4赤羽","東北4赤羽","東北赤羽"]],
    ["トウホオ",["東北線大宮","東北線4大宮","東北本線赤羽","東北本線4赤羽","東北4赤羽","東北大宮"]],
    ["トウホ4",["埼京線","東北本線4","東北線4","東北4","埼京"]],
    ["トウホ6",["東北本線6","東北線6","東北6","東北接続線","東北接"]],
    ["-トウホ-",["-東北(本?線)?-","-(JR)?宇都宮線-"]],
    ["ソウフ2",["総武本線2","総武線2","総武2","御茶ノ水支線","御茶水支線"]],
    ["ケイヨ2",["京葉線2","京葉2","二俣支線","京葉別線2"]],
    ["ケイヨ3",["京葉線3","京葉3","高谷支線","京葉別線3","京葉別線"]],
    ["チユトオ",["中央(東|本)?線?2?岡谷"]],
    ["チユトシ",["中央(東|本)?線?2?塩尻"]],
    ["チユト2",["中央(東|本)?線?2(辰野)?(別線|支線)?","辰野(別|支)?線","中央線?(支|別)線","大八(廻|回)り"]],
    ["-チユト-",["-(中央(東|本)?線)?みどり湖(経由)?-"]],
    ["ヤマテ1",["山手線?1"]],
    ["ヤマテ2",["山手線?2"]],
    ["-ヤマテ1-",["-山手線-"]],
    ["-ヨコス-",["-横須賀線-","-スカ線-"]],
    ["ヒンカ",["品鶴支?線"]],
    ["トウカ3",["東海道本線羽沢支線","東海道線羽沢支線","東海道羽沢支線","羽沢線","羽沢支線","東海道本線3","東海道線3","東海3","東海道3"]],
    ["ナンフ2",["南武尻手線","南武線浜川崎支線","浜川崎支線","南武浜川崎線","南武線浜川崎線"]],
    ["ツルミ2",["鶴見線2","鶴見2","鶴見線海芝浦支線","鶴見線海芝浦線","鶴見線芝浦支線","鶴見線芝浦線","海芝浦支線","芝浦支線"]],
    ["ツルミ3",["鶴見線3","鶴見3","鶴見線大川支線","鶴見線大川線","鶴見大川線","大川支線","大川線"]],
    ["ナリタ2",["成田線2","成田2","成田線我孫子支線","成田線我孫子線","成田我孫子線","我孫子支線","我孫子線"]],
    ["ナリタ3",["成田線3","成田3","成田線空港支線","成田線空港線","成田空港線","空港支線"]],
    ["スイク2",["水郡線2","水郡2","水郡線太田支線","水郡線太田線","太田支線","太田線"]],
    ["ハント",["磐越東線","磐越東","磐東線","磐東"]],
    ["ハンサ",["磐越西線","磐越西","磐西線","磐西","森と水とロマンの?鉄道"]],
    ["リクト",["陸羽東線","陸羽東","陸東線","陸東"]],
    ["リクサ",["陸羽西線","陸羽西","陸西線","陸西"]],
    ["-コウミ-",["-小海線-","-八(ケ|ヶ)岳高原線?-"]],
    ["ハコタ2",["函館線2","函館本線2","函館2","函館線東森別線","函館本線東森別線","東森別線","函館本線砂原支線","函館線砂原支線","砂原支線"]],
    ["ムロラ2",["室蘭(線|本線)?2","室蘭本線室蘭支線","室蘭(本線|線)?支線"]],
    ["トウカ2",["東海道本線2","東海道?線?2","(東海道(本?線)?2?)?美濃赤坂支?線"]],
    ["トウカ",["東海道線","東海道?(本?線)?","(JR)?京都線","(JR)?琵琶湖線?"]],
    ["-イトウ-",["-伊東線-"]],

    ["-セキシソ-",["-石勝石北線?-"]],
    ["-ウチウソ-",["-内浦湾?線?-"]],

    ["-コテン-",["-御殿(場線)?-"]],

    ["-エツホ-",["-越美?北線?-","-越美-"]],
    ["オサヒ2",["おおさか?東線?2"]],
    ["オサヒ",["おおさか?東線?"]],
    ["サンヨ2",["山陽本線2","山陽線?2","山陽本?線2?和田岬支?線","(山陽)?和田岬支?線"]],

    ["-オオサ2-",["-西九条-大阪環状?線?2?-","-大阪環状?線?2?-西九条"]],
    ["-オオサ1-",["-京橋-大阪環状?線?-","-大阪環状?線?-京橋-"]],

    ["オオサ2",["大阪環状?線?2"]],
    ["オオサ1",["大阪環状線","大阪環状?1?"]],
    ["ハンワ2",["阪和線?2(東羽衣支?線?)?","(阪和線?)?東羽衣支?線"]],
    ["-カンク-",["-関西空港線?-"]],
    ["-カンサ-",["-関西(本線|線)?-","-(JR)?大和路線?-"]],
    ["-フクチ-",["-福知山?線?-","-(JR)?宝塚線-"]],
    ["-カタマ-",["-片町線?-","-(JR)?学研都市線-"]],
    ["-サクシ-",["-桜島線-","-(JR)?(ゆめ|夢)咲線?-"]],
    ["-キセイ-",["-紀勢(本?線)?-","-きのくに線?-"]],
    ["-カコカ-",["-加古川?線?-"]],
    ["-ワカヤ-",["-和歌-","-和歌山線-"]],
    ["-キヒ-",["-吉備線?-","-桃太郎線?-"]],
    ["-ウノ-",["-宇野(みなと)?線-"]],
    ["サンイ2",["山陰本線2","山陰線2","山陰2","山陰本線仙崎支線","山陰線仙崎支線","山陰本線仙崎線","山陰線仙崎線","山陰仙崎線","山陰仙崎支線","仙崎支線","仙崎線"]],
    ["-サンイ-",["-山陰(本線|線)?-","-(JR)?嵯峨野線?-"]],
    ["オノタ2",["小野田線長門本山支線","小野田線?2(長門)?(本山)?(支線|別線|線)?","(小野田線?)?2?(長門)?本山支?線"]],
    ["ウチコ",["ウチコソ","内子(総称)?線"]],
    ["ヨサン2",["予讃本線2","予讃線?2"]],
    ["ヨサン3",["予讃本線3","予讃線?3"]],
    ["-ヨサン-",["-予讃本?線-","-(愛(ある)?)?伊予灘線?-"]],
    ["-トクシ-",["-徳島線-","(よし|吉)(の|野)(川|かわ|がわ)(ブルー)?(ライン|線)"]],
    ["カシイ2",["香椎線?2","海の中道線"]],
    ["-カシイ-",["-香椎線-","-宇美線-"]],
    ["チクホ2",["筑豊本線2","筑豊線?2","若松線"]],
    ["チクヒ2",["筑肥線?2"]],
    ["ナカサ2",["長崎本線2長与支線","長崎(本?線)?2((長与|東園)((支|別)?線)?)?","(長崎(本?線)?)2?(長与|東園)(支|別)?線"]],
    ["ナカサキ",["長崎本線喜々津","長崎線?喜々津"]],
    ["ナカサウ",["長崎本線浦上","長崎線?浦上"]],
    ["ミヤクウ",["宮崎空港線?"]],
    //以下特殊経由線
    ["ムロラオ",["静狩","旭浜"]],
    ["エチコニ",["上所","白山"]],
    ["エチコカ",["柏崎"]],
    ["ナリタサ",["酒井","酒々井"]],
    ["ヨサンム",["高野川"]],
    ["ヨサンイ",["五郎"]],
    ["シヨハイ",["逢隈","亘理"]],
    ["シヨハニ-",["三河島-","三河-"]],
    ["-カントク",["-周防花岡","-花岡"]],
    ["-チクホハ-",["-筑前山家-","-原田線-","-原田-"]],
    ["-チユトシ-",["-\\(中\\)小野-","-小野-"]],
    //以下私鉄線
    ["2501-2503-2504-2505",["盛岡-目時-八戸"]],
    ["2501-2503-2504-2506",["盛岡-目時-野辺地"]],
    ["2501-2503-2504-2507",["盛岡-目時-青森"]],
    ["2503-2504-2505",["目時-八戸"]],
    ["2503-2504-2506",["目時-野辺地"]],
    ["2503-2504-2507",["目時-青森"]],
    ["2505-2504-2503-2501-",["八戸-目時-盛岡"]],
    ["2506-2504-2503-2501-",["野辺地-目時-盛岡"]],
    ["-2507-2504-2503-2501-",["-青森-目時-盛岡"]],
    ["2505-2504-2503",["八戸-目時"]],
    ["2506-2504-2503",["野辺地-目時"]],
    ["-2507-2504-2503-",["-青森-目時-"]],
    ["2501-2502",["盛岡-好摩"]],
    ["2502-2503",["好摩-目時"]],
    ["2501-2503",["盛岡-目時"]],
    ["2505-2506",["八戸-野辺地"]],
    ["2506-2505",["野辺地-八戸"]],
    ["2505-2507",["八戸-青森"]],
    ["-2507-2505-",["-青森-八戸-"]],
    ["-2502-",["-好摩-"]],
    ["-2506-",["-野辺地-"]],
    ["-2507-",["-青森-"]],
    ["-2501-",["-IGR(いわて銀河鉄道)?-","-いわて(銀河)?(鉄道)?-"]],
    ["-2504-",["-青い?森(鉄道)?-"]],
    ["-2200-2218-",["-柳津-BRT.?-気仙沼-"]],
    ["-2218-2200-",["-気仙沼-BRT.?-柳津-"]],
    ["-2200-",["(-(BRT|brt).?)?-柳津-((BRT|brt).?-)?"]],
    ["-2218-",["(-(BRT|brt).?)?-気仙沼-((BRT|brt).?-)?"]],
    ["-2200-",["-(気仙沼?線?|大船渡線?|気仙沼?線?-?大船渡線?)?(BRT|brt).?-"]],
    ["-伊豆急行-",["-(伊豆急行?(伊豆(急行)?線)?)-"]],
    ["-4687-",["-(伊豆急行-)?伊東-(伊豆急行-)?","-伊豆急行-"]],
    ["-ほくほく-",["-北越急行ほくほく線-","-北越急行-","-ほくほく線-"]],
    ["-3711-",["-(ほくほく-)?六日町-(ほくほく-)?"]],
    ["-3712-",["-(ほくほく-)?十日町-(ほくほく-)?"]],
    ["-3713-",["-(ほくほく-)?犀潟-(ほくほく-)?"]],
    ["-3711-",["-ほくほく-"]],
    ["-5573-",["-直江津-"]],
    ["-5572-",["-(えちごトキめき鉄道|えちトキ)-"]],
    ["-ハピふく-",["-ハピラインふくい-","-ふくい-","-ハピふくい-"]],
    ["-6208-",["-敦賀-ハピふく-","-ハピふく-敦賀-"]],
    ["-花堂-",["-越前花堂-"]],
    ["-6219-6218-",["-福井-花堂-","-福井-ハピふく-花堂-"]],
    ["-6218-6219-",["-花堂-福井-","-花堂-ハピふく-福井-"]],
    ["-6218-",["-越前花堂-","-花堂-"]],
    ["-6201-6202-",["-金沢-津幡-"]],
    ["-6202-6201-",["-津幡-金沢-"]],
    ["-6202-",["-津幡-"]],
    ["-6201-",["-IR(いしかわ)?(鉄道)?-"]],
    ["-6205-6206-",["-高岡-富山-"]],
    ["-6206-6205-",["-富山-高岡-"]],
    ["-6205-",["-高岡-"]],
    ["-6204-",["-あいの風(とやま)?(鉄道)?-"]],
    ["-6185-",["(-七尾)?-(のと(鉄道)?七尾線|のと鉄道)-(七尾-)?","-七尾-"]],
    ["-伊勢鉄道-",["-(伊勢鉄道(伊勢線)|伊勢線|いせてつ)-"]],
    ["-5557-",["-(伊勢鉄道-)?河原田-(伊勢鉄道-)?"]],
    ["-5558-",["-(伊勢鉄道-)?津-(伊勢鉄道-)?"]],
    ["-5557-",["-伊勢鉄道-"]],
    ["-近鉄-",["-近畿日本鉄道線-","-近畿日本鉄道-","-近鉄..線-","-近鉄線-","-近鉄-"]],
    ["-6535-",["(-近鉄)?-鶴橋-(近鉄-)?"]],
    ["-6542-",["(-近鉄)?-松阪-(近鉄-)?"]],
    ["-6542-",["-近鉄-"]],
    ["-京都丹後-",["-京都丹後鉄道宮豊線-","-京都丹後鉄道宮福線-","-京都丹後鉄道-","-京丹後宮福-","-京丹後宮津-","-京丹後-"]],
    ["-6881-6883-",["-福知山-(京都丹後-)?西舞鶴-"]],
    ["-6881-6884-",["-福知山-(京都丹後-)?豊岡-"]],
    ["-6883-6881-",["-西舞鶴-(京都丹後-)?福知山-"]],
    ["-6884-6881-",["-豊岡-(京都丹後-)?福知山-"]],
    ["-6883-",["(-京都丹後)?-西舞鶴-(京都丹後-)?"]],
    ["-6884-",["(-京都丹後)?-豊岡-(京都丹後-)?"]],
    ["-6881-",["-福知山-京都丹後-","-京都丹後-福知山-"]],
    ["-6881-",["-京都丹後-"]],
    ["-智頭急行-",["-智頭急行?智頭線-","-智頭線-","-智頭急-"]],
    ["-6635-",["-上郡-智頭急行-","-智頭急行-上郡-","-上郡-"]],
    ["-6636-",["-佐用-智頭急行-","-智頭急行-佐用-","-佐用-"]],
    ["-6637-",["-智頭-智頭急行-","-智頭急行-智頭-","-智頭-"]],
    ["-6635-",["-智頭急行-"]],
    ["-土佐くろ-",["-土佐くろ(しお鉄道)?..線-","-土佐くろしお鉄道...線-","-(土佐)?(くろ)?(しお)?(鉄道)?ごめん・?なはり線-","-土佐くろ(しお)?鉄道-","-くろしお線-","-土佐くろ-","-(四万十|しまんと)くろしおライン-"]],
    ["-7551-",["(-土佐くろ)?-窪川-(土佐くろ-)?"]],
    ["-7552-",["(-土佐くろ)?-若井-(土佐くろ-)?"]],
    ["-7553-",["(-土佐くろ)?-後免-(土佐くろ-)?"]],
    ["-7551-",["-土佐くろ-"]],
    ["-福岡市高-",["-福岡市交通局高速鉄道-","-福岡市交通局-","-福岡市営地下鉄空港線-","-福岡市地下鉄空港線-","-福岡市営地下鉄-","-福岡市地下鉄-","-地下鉄空港-","-福岡市高速鉄道-","-福岡市高速鉄-"]],
    ["-チクヒ2-9509-",["-筑肥線-姪浜-福岡市高-","-筑肥-姪浜-福岡市高-","-筑肥線-姪浜-","-筑肥-姪浜-"]],
    ["-9509-チクヒ2-",["-福岡市高-姪浜-筑肥線-","-福岡市高-姪浜-筑肥-","-姪浜-筑肥線-","-姪浜-筑肥-"]],
    ["-9508-9509-",["-博多-福岡市高-姪浜-","-博多-姪浜-"]],
    ["-9509-9508-",["-姪浜-福岡市高-博多-","-姪浜-博多-"]],
    ["-9509-",["-姪浜-福岡市高-","-福岡市高-姪浜-","-姪浜-"]],
    ["-9508-",["-博多-福岡市高-","-福岡市高-博多-","-福岡市高-"]],

];henkan.d = [
    ["チユト-チユサ",["東中野-中央","東中野-中央線"]],
    ["チユサ-チユト",["鶴舞-中央","鶴舞-中央線"]],
    ["チユト-シノノ",["東中野-中央-シノノ","中央-シノノ"]],
    ["チユト-シノノ-オオイ",["東中野-中央-オオイ","中央-オオイ"]],
    ["シノノ-チユト",["シノノ-中央-東中野","シノノ-中央"]],
    ["オオイ-シノノ-チユト",["オオイ-中央-東中野","オオイ-中央"]],
    ["-チユト-ミノフ-",["-中央-ミノフ-"]],
    ["-ミノフ-チユト-",["-ミノフ-中央-"]],
    ["-チユト-",["-中央線-","-中央-"]],//中央は、とりあえず中央東線と解釈
];henkan.d2 = [
    ["トウホ",["槻木","蓮田"]],
    ["タカサ",["宮原"]],
    ["トウホ2",["王子","東十条"]],
    ["オウウ",["鶴ケ坂"]],
    ["ヤマテ1",["原宿"]],
    ["ヤマテ2",["駒込","巣鴨","大塚","目白","新大久保"]],
    ["アカハ",["十条","板橋"]],
    ["チユト",["東中野"]],
    ["チユサ",["鶴舞"]],
    ["カンサ",["八田","井田川","平野"]],
    ["サクラ",["京終"]],
    ["オオサ2",["\\(環\\)福島","西九条"]],
    ["(北)福島",["福島"]],
    ["オオサ1",["天満","京橋","寺田町"]],
    ["サンイ",["二条","綾羅木"]],

    //以下経路自動補助
    ["-ナンフ-ナンフ2-ツルミ-",["-ナンフ-(尻手-)?(浜川崎-)?ツルミ-"]],
    ["-ツルミ-ナンフ2-ナンフ-",["-ツルミ-(浜川崎-)?(尻手-)?ナンフ-"]],
    ["-ケイヨ-ケイヨ3-ソウフ-",["-ケイヨ-市川塩浜-(西船橋-)?ソウフ-"]],
    ["-ケイヨ-ケイヨ3-ムサシ-",["-ケイヨ-(市川塩浜-)?(西船橋-)?ムサシ-"]],
    ["-ケイヨ-ケイヨ2-ソウフ-",["-ケイヨ-南船橋-(西船橋-)?ソウフ-"]],
    ["-ケイヨ-ケイヨ2-ムサシ-",["-ケイヨ-南船橋-(西船橋-)?ムサシ-"]],
    
    ["-ソウフ-ケイヨ3-ケイヨ-",["-ソウフ-(西船橋-)?市川塩浜-ケイヨ-"]],
    ["-ムサシ-ケイヨ3-ケイヨ-",["-ムサシ-(西船橋-)?(市川塩浜-)?ケイヨ-"]],
    ["-ソウフ-ケイヨ2-ケイヨ-",["-ソウフ-(西船橋-)?南船橋-ケイヨ-"]],
    ["-ムサシ-ケイヨ2-ケイヨ-",["-ムサシ-(西船橋-)?南船橋-ケイヨ-"]],
    ["-ケイヨ-ケイヨ3-ケイヨ2-ケイヨ-",["-ケイヨ-市川塩浜-(西船橋-)?南船橋-ケイヨ-"]],
    ["-ケイヨ-ケイヨ2-ケイヨ3-ケイヨ-",["-ケイヨ-南船橋-(西船橋-)?市川塩浜-ケイヨ-"]],

    ["-シヨハ-ナリタ2-ナリタ",["-シヨハ-(我孫子-|トキアコ-)?ナリタ-(成田-|チハナタ-)?ナリタ"]],
    ["-シヨハニ-ナリタ2-ナリタ",["-シヨハニ-(我孫子-|トキアコ-)?ナリタ-(成田-|チハナタ-)?ナリタ"]],
    ["-シヨハイ-ナリタ2-ナリタ",["-シヨハイ-(我孫子-|トキアコ-)?ナリタ-(成田-|チハナタ-)?ナリタ"]],
    ["-ナリタサ-ナリタ2-シヨハ",["-ナリタサ-(成田-|チハナタ-)?ナリタ-(我孫子-|トキアコ-)?シヨハ"]],
    ["-ナリタマ-ナリタ2-シヨハ",["-ナリタマ-(成田-|チハナタ-)?ナリタ-(我孫子-|トキアコ-)?シヨハ"]],
    ["-ナリタ3-ナリタ2-シヨハ",["-ナリタ3-(成田-|チハナタ-)?ナリタ-(我孫子-|トキアコ-)?シヨハ"]],
    ["-ナリタ-ナリタ2-シヨハ",["-ナリタ-(成田-|チハナタ-)?ナリタ-(我孫子-|トキアコ-)?シヨハ"]],

    ["-アカハ-ヤマテ2-チユト-ヤマテ1-トウカ-",["-アカハ-(池袋-)?ヤマテ1-(品川-)?トウカ-"]],
    ["-アカハ-ヤマテ2-チユト-ヤマテ1-ヒンカ",["-アカハ-(池袋-)?ヤマテ1-(品川-)?ヒンカ"]],
    ["-ヒンカ$1-ヤマテ1-チユト-ヤマテ2-$2-",["-ヒンカ(シ|ツ|)-(?:品川-)?ヤマテ1-(?:池袋-)?(アカハ|トウホ)-"]],
    ["-$1-ヤマテ2-チユト-ヤマテ1-ヒンカ$2-",["-(アカハ|トウホ)-(?:池袋-)?ヤマテ1-(?:品川-)?ヒンカ(シ|ツ|)-"]],
    ["-$1-ヤマテ2-$2-",["-(アカハ|チユト)-(?:池袋-|新宿-)?ヤマテ1-(?:日暮里-)?(トウホ|シヨハ|シヨハニ)-"]],
    ["-$1-ヤマテ2-$2-",["-(トウホ|シヨハ|シヨハニ)-(?:日暮里-)?ヤマテ1-(?:池袋-|新宿-)?(アカハ|チユト)-"]],

    ["-トウホ-",["-オク-","-(東北)?尾久線?-"]],//尾久線を東北線に変換
    ["-トウホ2-ヤマテ2-トウホ-",["-トウホ-(田端-)?ヤマテ1-日暮里-$"]],//日暮里は尾久線の特殊経由線印字
    ["-トウホ-ヤマテ2-トウホ2-",["^-日暮里-ヤマテ1-(田端-)?トウホ-"]],//〃
    ["-シヨハ-トウホ-",["-シヨハニ?-日暮里-$"]],
    ["-トウホ-441005-シヨハ-",["^-日暮里-シヨハニ?-"]],
    ["-トウホ-",["-トウホ-(田端-|日暮里-)?ヤマテ1-(田端-|日暮里-|)?トウホ-"]],//東北・山手・東北はもうめんどいから尾久経由へ変換
    ["-トウホ2-ヤマテ2-441005-シヨハ-",["-トウホ-(田端-)?ヤマテ1-(日暮里-)?シヨハニ?-"]],
    ["-シヨハ-441005-ヤマテ2-トウホ2-",["-シヨハニ?-(日暮里-)?ヤマテ1-(田端-)?トウホ-"]],
    
    ["-シンエ2-タカサ-",["^-シンエ-(高崎|タカタカB?|411416)?-?(高崎線|タカサ)-"]],
    ["-シンエ2-タカタカB-ホクシ-",["^-シンエ-(高崎|タカタカB?|411416)?-?ホクシ-"]],
    ["-シンエ2-タカタカB-シヨシ-",["^-シンエ-(高崎|タカタカB?|411416)?-?シヨシ-"]],
    ["-シンエ2-タカタカB-新幹線-",["^-シンエ-(高崎|タカタカB?|411416)?-?新幹線-"]],
    ["-シンエ2-シヨエ-",["^-シンエ-(高崎|タカタカB?|411416)?-?(上越線?|シヨエ)-"]],

    ["-タカサ-シンエ2",["^-(高崎線|タカサ)-(高崎|タカタカB?|411416)?-?シンエ-"]],
    ["-ホクシ-タカタカB-シンエ2-",["^-(北陸新幹線|ホクシ)-(高崎|タカタカB?|411416)?-?シンエ-"]],
    ["-シヨシ-タカタカB-シンエ2-",["^-(上越新幹線|シヨシ)-(高崎|タカタカB?|411416)?-?シンエ-"]],
    ["-新幹線-タカタカB-シンエ2-",["^-新幹線-(高崎|タカタカB?|411416)?-?シンエ-"]],
    ["-シヨエ-シンエ2-",["^-(上越線?|シヨエ)-(高崎|タカタカB?|411416)?-?シンエ-"]],

    ["-シンエ3-ナノナノB-ホクシ-",["-シンエ-(長野|ナノナノB?|511114)?-?(ホクシ|(北陸)?新幹線)-"]],
    ["-シンエ3-シノノ-",["-シンエ-(篠ノ井|ナノシノ|511112)?-?(篠ノ?井線|シノノ)-"]],
    ["-ホクシ-ナノナノB-シンエ3-",["-(ホクシ|(北陸)?新幹線)-(長野|ナノナノB?|511114)?-?シンエ-"]],
    ["-シノノ-シンエ3-",["-(篠ノ?井線|シノノ)-(篠ノ井|ナノシノ|511112)?-?シンエ-"]],

    ["-カタシ-アキカタB-オウウ-アテラ-",["-カタシ-(山形-)?アテラ-"]],
    ["-アテラ-オウウ-アキカタB-カタシ-",["-アテラ-(山形-)?カタシ-"]],
    ["-カタシ-アキカタB-オウウ-センサ-",["-カタシ-(山形-)?センサ-"]],
    ["-センサ-オウウ-アキカタB-カタシ-",["-センサ-(山形-)?カタシ-"]],
    ["-トホシ-トキミヤB-トウホ-カラス-",["-(トホシ|新幹線)-(宇都宮-)?カラス-"]],
    ["-カラス-トウホ-トキミヤB-トホシ-",["-カラス-(宇都宮-)?(トホシ|新幹線)-"]],
    ["-シンカ-ナコナコB-トウカ-チユサ-",["-(シンカ|新幹線)-(名古屋-)?(金山-)?チユサ-"]],
    ["-チユサ-トウカ-ナコナコB-シンカ-",["-チユサ-(金山-)?(名古屋-)?(シンカ|新幹線)-"]],
    ["-$1-サンヨ-オカオカB-シンカ-",["-(アコウ|アコウヒ)-(東岡山-)?(岡山-|オカオカB?-)?(シンカ|新幹線)-"]],
    ["-シンカ-オカオカB-サンヨ-$1-",["-(?:シンカ|新幹線)-(?:岡山-|オカオカB?-)?(?:東岡山-)?(アコウ|アコウヒ)-"]],
    ["-ハクヒ-サンヨ-オカオカB-シンカ-",["-ハクヒ-(倉敷-)?(岡山-|オカオカB?-)?(シンカ|新幹線)-"]],
    ["-シンカ-オカオカB-サンヨ-ハクヒ-",["-(シンカ|新幹線)-(岡山-|オカオカB?-)?(倉敷-)?ハクヒ-"]],
    ["-シンカ-ヒロヒロB-サンヨ-クレカ-",["-(シンカ|新幹線)-(広島-)?(海田市-)?(矢野|クレカ|呉線海田市)-"]],
    ["-クレカ-サンヨ-ヒロヒロB-シンカ-",["-(矢野|クレカ|呉線海田市)-(海田市-)?(広島-)?(シンカ|新幹線)-"]],
    ["-シンカ-ヒロヒロB-サンヨ-クレ-",["-(三原|ヒロミハ|800601)-(シンカ|新幹線)-(広島-)?(海田市-)?クレ-"]],
    ["-クレ-サンヨ-ヒロヒロB-シンカ-",["-クレ-(海田市-)?(広島-)?(シンカ|新幹線)-(三原|ヒロミハ|800601)-"]],
    ["-$1-モシハカB-カコシ-ササク-",["-(シンカ|キユシ|新幹線)-(博多-)?ササク-"]],
    ["-ササク-カコシ-モシハカB-$1-",["-ササク-(?:博多-)?(シンカ|キユシ|新幹線)-"]],
    ["-キユシ-クマクマB-カコシ-ミスミ-",["-(キユシ|新幹線)-(熊本-)?ミスミ-"]],
    ["-ミスミ-カコシ-クマクマB-キユシ-",["-ミスミ-(熊本-|クマクマB-)?(キユシ|新幹線)-"]],
    
    ["-オサヒ-",["-オサヒ2?-((鴫野|610918|オサシキ|放出|610917|オサハナ))?-?(カタマ-)?(鴫野|610918|オサシキ|放出|610917|オサハナ)?-?オサヒ2?-"]],

    ["-$1-ヤマテ2-$2-",["-(アカハ|チユト)-(?:池袋-|442203-|トキイケ-)?ヤマテ(?:1|2)?-(アカハ|チユト)-"]],
    ["-$1-ヤマテ1-$2-",["-(チユト|品川|トミシナ|440106|シンカ|ヒンカシ|ヒンカツ|ヒンカ|トウカ)-(?:代々木-|440509-|トニヨヨ-)?ヤマテ(?:1|2)?-(チユト|品川|トミシナ|440106|シンカ|ヒンカシ|ヒンカツ|ヒンカ|トウカ)-"]],
    ["-$1ヤマテ2-チユト-ヤマテ1-$2-",["-(アカハ-(?:池袋-|442203-|トキイケ-)?|(?:トウホ|シヨハニ?)-(?:日暮里-|441005-|トキニツ-)?|トウホ2-(?:田端-|441006-|トキハタ-)?)ヤマテ(?:2|1)?-(品川|トミシナ|440106|シンカ|ヒンカシ|ヒンカツ|ヒンカ|トウカ)-"]],

    ["-ホクリ-オサマイB-シンカ-",["-ホクリ-(オサキトB?|京都|610116)-シンカ-"]],
    ["-シンカ-オサマイB-ホクリ-",["-シンカ-(オサキトB?|京都|610116)-ホクリ-"]]
];henkan.k70 = [
    ["チユト-ヤマテ1-ヒンカ",["チユト-ヒンカ"]],
    ["ヒンカ-ヤマテ1-チユト",["ヒンカ-チユト"]],
    ["ヒンカシ-ヤマテ1-チユト",["ヒンカシ-チユト"]],
    ["チユト-ヤマテ2-アカハ-トウホ4",["チユト-トウホ4"]],
    ["チユト-ヤマテ2-アカハ-トウホア",["チユト-トウホア"]],
    ["トウホ4-アカハ-ヤマテ2-チユト",["トウホ4-チユト"]],
    ["トウホア-アカハ-ヤマテ2-チユト",["トウホア-チユト"]],
    ["トウホア-トウホ2-ヤマテ2-シヨハ",["トウホア-シヨハ"]],//シヨハニもヒットするはず
    ["トウホ4-トウホ2-ヤマテ2-シヨハ",["トウホ4-シヨハ"]],
    ["シヨハニ-ヤマテ2-トウホ2-トウホア",["シヨハニ-トウホア"]],
    ["シヨハ-ヤマテ2-トウホ2-トウホア",["シヨハ-トウホア"]],
    ["シヨハニ-ヤマテ2-トウホ2-トウホ4",["シヨハニ-トウホ4"]],
    ["シヨハ-ヤマテ2-トウホ2-トウホ4",["シヨハ-トウホ4"]],
    ["チユト-ソウフ2-トウホ-シヨハ",["チユト-シヨハ"]],//シヨハニもヒットするはず
    ["シヨハ-日暮里-トウホ-ソウフ2-チユト",["シヨハ-チユト"]],
    ["シヨハニ-トウホ-ソウフ2-チユト",["シヨハニ-チユト"]],
    ["ヒンカ-品川-トウカ-ケイヨ",["ヒンカ-ケイヨ"]],
    ["ヒンカシ-トウカ-ケイヨ",["ヒンカシ-ケイヨ"]],
    ["ケイヨ-トウカ-ヒンカ",["ケイヨ-ヒンカ"]],
    ["ヒンカ-品川-トウカ-トウホ-シヨハ",["ヒンカ-シヨハ"]],
    ["ヒンカシ-トウカ-トウホ-シヨハ",["ヒンカシ-シヨハ"]],
    ["シヨハ-トウホ-トウカ-ヒンカ",["シヨハ-ヒンカ"]],
    ["シヨハニ-トウホ-トウカ-ヒンカ",["シヨハニ-ヒンカ"]],
    ["ヒンカ-品川-トウカ-トウホ-トウホア",["ヒンカ-トウホア"]],
    ["ヒンカ-品川-トウカ-トウホ-トウホ4",["ヒンカ-トウホ4"]],
    ["ヒンカシ-トウカ-トウホ-トウホア",["ヒンカシ-トウホア"]],
    ["ヒンカシ-トウカ-トウホ-トウホ4",["ヒンカシ-トウホ4"]],
    ["ヒンカ-品川-トウカ-トウホ",["ヒンカ-トウホ"]],
    ["ヒンカシ-トウカ-トウホ",["ヒンカシ-トウホ"]],
    ["トウホ-トウカ-品川-ヒンカ",["トウホ-ヒンカ"]],
    ["トウホア-トウホ-トウカ-品川-ヒンカ",["トウホア-ヒンカ"]],
    ["トウホ4-赤羽-トウホ-トウカ-ヒンカ",["トウホ4-ヒンカ"]],
    ["ソウフ-ソウフ2-トウホ-シヨハ",["ソウフ-シヨハ"]],
    ["シヨハ-日暮里-トウホ-ソウフ2-ソウフ",["シヨハ-ソウフ"]],
    ["シヨハニ-トウホ-ソウフ2-ソウフ",["シヨハニ-ソウフ"]],
    ["ソウフ-トウカ-品川-ヒンカ",["ソウフ-ヒンカ"]],
    ["ヒンカ-品川-トウカ-ソウフ",["ヒンカ-ソウフ"]],
    ["ヒンカシ-トウカ-ソウフ",["ヒンカシ-ソウフ"]],
    ["トウホア-トウホ-ケイヨ",["トウホア-ケイヨ"]],
    ["トウホア-トウホ-ソウフ",["トウホア-ソウフ"]],
    ["トウホ4-赤羽-トウホ-ケイヨ",["トウホ4-ケイヨ"]],
    ["トウホ4-赤羽-トウホ-ソウフ",["トウホ4-ソウフ"]],
    ["-チユト-ヤマテ1-$1-",["-チユト-(品川|ヒンカ|ヒンカシ)-"]],
    ["-$1-ヤマテ1-チユト-",["-(品川|ヒンカ|ヒンカシ)-チユト-"]]
];henkan.tsta = [];
for (let i = 0;i < sta.alltkana.length;i++) {
    if (sta.tkana[sta.alltkana[i]].sta[0][0] == sta.kana[sta.tkana[sta.alltkana[i]].kana].sta[0][0]) henkan.tsta.push([sta.alltkana[i],sta.tkana[sta.alltkana[i]].sta[1][1]]);
    else henkan.tsta.push([sta.alltkana[i],sta.tkana[sta.alltkana[i]].sta[sta.tkana[sta.alltkana[i]].sta.length - 2][1]]);
};henkan.f = (v,fst,fin) => {
    [henkan.v,henkan.v2] = [[],[]];
    if (!Array.isArray(v)) {
        henkan.v = v.replace(/\s+/g, "").replaceAll(/[-ー・·]/g,'-');
    } else {
        henkan.v = v.join('-');
    } if (henkan.v.length == 0) return henkan.space(fst,fin); 
    henkan.v = `-${tohalf(henkan.v)}-`;
    for (let i = 0;i < sta.alltkana.length;i++) {
        henkan.v = henkan.v.replaceAll(sta.tkana[sta.alltkana[i]].name,sta.alltkana[i]);
        if (sta.tkana[sta.alltkana[i]].name.includes('本線')) henkan.v = henkan.v.replaceAll(sta.tkana[sta.alltkana[i]].name.replaceAll("本線","線"),sta.alltkana[i]);
        henkan.v = henkan.v.replaceAll(sta.tkana[sta.alltkana[i]].name.replaceAll(/本線|線/g,""),sta.alltkana[i]);
    } for (let i = 0;i < henkan.yure.length;i++) {
        /*for (let i2 = 0;i2 < henkan.yure[i][1];i++) {
            temp.i62 = henkan.yure[i][1][i2].replaceAll(/支線|別線|本線/g,"線");
            if (temp.i62 != henkan.yure[i][1][i2] && henkan.yure[i][1].indexOf(temp.i62) != -1) henkan.yure[i][1].push(temp.i62);
        }*/temp.i61 = new RegExp(henkan.yure[i][1].join('|'),'g');
        henkan.v = henkan.v.replaceAll(temp.i61,henkan.yure[i][0]);
    } for (let i = 0;i < sta.allkana2.length;i++) {
        if (sta.kana[sta.allkana2[i]].name3 == "新幹線") break;
        temp.i62 = sta.kana[sta.allkana2[i]].name;
        if (sta.kana[sta.allkana2[i]].name.includes('本線')) temp.i62 += `|${sta.kana[sta.allkana2[i]].name.replaceAll('本線','線')}`;
        if (sta.kana[sta.allkana2[i]].name3 != "") temp.i62 += `|${sta.kana[sta.allkana2[i]].name3}`;
        temp.i61 = new RegExp(temp.i62,'g');
        henkan.v = henkan.v.replaceAll(temp.i61,sta.allkana2[i]);
    } for (let i = 0;i < henkan.d.length;i++) {
        //console.log(JSON.parse(JSON.stringify(henkan.v)));
        temp.i61 = new RegExp(henkan.d[i][1].join('|'),'g');/*.replaceAll('(','\\(').replaceAll(')','\\)')*/
        henkan.v = henkan.v.replaceAll(temp.i61,henkan.d[i][0]);
    } for (let i = 0;i < henkan.tsta.length;i++) {
        henkan.v = henkan.v.replaceAll(henkan.tsta[i][1],henkan.tsta[i][0]);
    } for (let i = 0;i < henkan.d2.length;i++) {
        //console.log(JSON.parse(JSON.stringify(henkan.v)));
        temp.i61 = new RegExp(henkan.d2[i][1].join('|'),'g');/*.replaceAll('(','\\(').replaceAll(')','\\)')*/
        henkan.v = henkan.v.replaceAll(temp.i61,henkan.d2[i][0]);
    } for (let i = 0;i < henkan.k70.length;i++) {
        temp.i61 = new RegExp(henkan.k70[i][1].join('|'),'g');
        henkan.v = henkan.v.replaceAll(temp.i61,henkan.k70[i][0]);
    } henkan.v2 = henkan.v.split('-');
    henkan.v2.shift();
    henkan.v2.pop();
    henkan.v = JSON.parse(JSON.stringify(henkan.v2));
    for (let i = 0;i < henkan.v2.length;i++) if (henkan.v2[i].toString().length == 5 && henkan.v2[i].toString().charAt(4) == "B") henkan.v2[i] = henkan.v2[i].substring(0,4);
    for (let i = 0;i < henkan.v.length;i++) {
        if (henkan.v[i] == "新幹線") {
            temp.i62 = [[],[]];
            for (let i2 = 0;i2 < sta.shinka.length;i2++) {
                temp.i63 = new Array(2);
                if (i != 0) {
                    if (sta.alltkana.indexOf(henkan.v[i - 1]) != -1) temp.i63[0] = sta.kana[sta.shinka[i2]].sta.find((e) => (Array.isArray(e[3]) && e[3].indexOf(sta.tkana[henkan.v[i - 1]].kana) != -1));
                    else temp.i63[0] = sta.kana[sta.shinka[i2]].sta.find((e) => henkan.v[i - 1] == e[0] || henkan.v[i - 1] == e[1] || henkan.v2[i - 1] == e[2] || (Array.isArray(e[3]) && e[3].indexOf(henkan.v[i - 1]) != -1));
                } else temp.i63[0] = sta.kana[sta.shinka[i2]].sta.find((e) => fst == e[0] || fst == e[1] || fst == e[2]);
                if (i != henkan.v.length - 1) {
                    if (sta.alltkana.indexOf(henkan.v[i + 1]) != -1) temp.i63[1] = sta.kana[sta.shinka[i2]].sta.find((e) => (Array.isArray(e[3]) && e[3].indexOf(sta.tkana[henkan.v[i + 1]].kana) != -1));
                    else temp.i63[1] = sta.kana[sta.shinka[i2]].sta.find((e) => henkan.v[i + 1] == e[0] || henkan.v[i + 1] == e[1] || henkan.v2[i + 1] == e[2] || (Array.isArray(e[3]) && e[3].indexOf(henkan.v[i + 1]) != -1)); 
                } else temp.i63[1] = sta.kana[sta.shinka[i2]].sta.find((e) => fin == e[0] || fin == e[1] || fin == e[2]);
                if (temp.i63[0] != void 0) temp.i62[0].push(sta.shinka[i2]);
                if (temp.i63[1] != void 0) temp.i62[1].push(sta.shinka[i2]);
            } temp.i63 = getIsDuplicate(temp.i62[0],temp.i62[1]);
            if (temp.i63.length > 0) henkan.v[i] = temp.i63[0];
            if (temp.i62[0].length == 0) henkan.v[i] = temp.i62[1][0];
            else if (temp.i62[1].length == 0) henkan.v[i] = temp.i62[0][0];
        }
    } temp.i71 =  [[],[]];
    temp.i74 = ["ヤマテ2","チクヒ2"];
    for (let i = 0;i < sta.allkana2.length;i++) {
        temp.i70 = [sta.kana[sta.allkana2[i]].sta.find((e) => e[0] == fst || e[1] == fst || e[2] == fst),sta.kana[sta.allkana2[i]].sta.find((e) => e[0] == fin || e[1] == fin || e[2] == fin)]
        if (temp.i70[0] != void 0) temp.i71[0].push(sta.allkana2[i]);
        if (temp.i70[1] != void 0) temp.i71[1].push(sta.allkana2[i]);
    } temp.i72 = ["ナリタ2","カシイ2","ハコタ2","オオサ2","チクヒ2","ネムロ2","ヤマテ2"];//重複する印字がある路線たち
    //console.log(JSON.parse(JSON.stringify(temp.i71)));
    if (temp.i71[0].length == 0);
    else {
        temp.i73 = false;
        for (let i = 0;i < temp.i72.length;i++) {
            if (temp.i71[0].includes(temp.i72[i]) && henkan.v[0] != temp.i72[i] && ((henkan.v.length == 1  && henkan.v[0].substring(0,3) == temp.i72[i].substring(0,3))|| henkan.v[1] == temp.i72[i].substring(0,3))) {
                henkan.v[0] = temp.i72[i];
                temp.i73 = true;  
                break;    
            }
        } if (temp.i73);
        else if (temp.i71[0].includes("トウホ") && !temp.i71[0].includes("トウホ2") && henkan.v[0] === "トウホ2") henkan.v.unshift("トウホ");
        else if (temp.i71[0].includes("トウホ2") && !temp.i71[0].includes("トウホ") && henkan.v[0] === "トウホ") {
            if (henkan.v.length === 1 && temp.i71[0].includes('トウホ2') && temp.i71[1].includes('トウホ2'));
            else if (/^日暮里$|^上野$|^秋葉原$|^神田$|^東京$|^シヨハ.?$|^ソウフ.?$|^チユト$|^トウカ$|^シンカ$|^トホシ$|^ホクシ$|^シヨシ$/.test(henkan.v[1]) || (henkan.v.length === 1 && sta.kana["トウホ"].sta.findIndex((e) => fin == e[0] || fin == e[1] || fin == e[2]) < 6)) henkan.v.splice(0,1,"トウホ2","ヤマテ2","トウホ");
            else henkan.v.splice(0,1,"トウホ2","トウホ");
        } else if (((sta.kana[temp.i71[0][0]].name3 == "" && /^ナカサウ$|^ナカサキ$/.test(henkan.v[0]) == false) || temp.i74.includes(temp.i71[0][0])) && henkan.v[0] != temp.i71[0][0]) {
            if (henkan.v[0].substring(0,3) == temp.i71[0][0].substring(0,3)) henkan.v[0] = temp.i71[0][0];
            else if (temp.i71[0].length == 1 && ((temp.i71[0][0] == "チクヒ2" && /^9508$|^9509$/.test(henkan.v[0])) == false)) henkan.v.unshift(temp.i71[0][0]);
        }
    } if (temp.i71[1].length == 0);
    else {
        temp.i73 = false;
        for (let i = 0;i < temp.i72.length;i++) {
            if (temp.i71[1].includes(temp.i72[i]) && henkan.v[henkan.v.length - 1] != temp.i72[i] && ((henkan.v.length == 1 && temp.i72[i].substring(0,3) == henkan.v[0]) || temp.i72[i].substring(0,3) == henkan.v[henkan.v.length - 2])) {
                henkan.v[henkan.v.length - 1] = temp.i72[i];
                temp.i73 = true;
                break;    
            }
        } if (temp.i73);
        /*if (temp.i71[1].includes('ナリタ2') && henkan.v[henkan.v.length - 1] != "ナリタ2") henkan.v[henkan.v.length - 1] = 'ナリタ2';
        else if (temp.i71[1].includes('カシイ2') && henkan.v[henkan.v.length - 1] != "カシイ2") henkan.v[henkan.v.length - 1] = 'カシイ2';
        */else if (temp.i71[1].includes("トウホ") && !temp.i71[1].includes("トウホ2") && henkan.v[henkan.v.length - 1] === "トウホ2") henkan.v.push("トウホ");
        else if (temp.i71[1].includes("トウホ2") && !temp.i71[1].includes("トウホ") && henkan.v[henkan.v.length - 1] === "トウホ") {
            if (henkan.v.length === 1 && temp.i71[0].includes('トウホ2') && temp.i71[1].includes('トウホ2'));
            else if (/^日暮里$|^上野$|^秋葉原$|^神田$|^東京$|^シヨハ.?$|^ソウフ.?$|^チユト$|^トウカ$|^シンカ$|^トホシ$|^ホクシ$|^シヨシ$/.test(henkan.v[henkan.v.length - 2]) || (henkan.v.length === 1 && sta.kana["トウホ"].sta.findIndex((e) => fst == e[0] || fst == e[1] || fst == e[2]) < 6)) henkan.v.splice(henkan.v.length - 1,1,"トウホ","ヤマテ2","トウホ2");
            else henkan.v.splice(henkan.v.length - 1,1,"トウホ","トウホ2");
        } else if (((sta.kana[temp.i71[1][0]].name3 == "" && /^ナカサウ$|^ナカサキ$/.test(henkan.v.at(-1)) == false) || temp.i74.includes(temp.i71[1][0])) && henkan.v[henkan.v.length - 1] != temp.i71[1][0]) {
            if (henkan.v[henkan.v.length - 1].substring(0,3) == temp.i71[1][0].substring(0,3)) henkan.v[henkan.v.length - 1] = temp.i71[1][0];
            else if (temp.i71[1].length == 1 && ((temp.i71[1][0] == "チクヒ2" && /^9508$|^9509$/.test(henkan.v.at(-1))) == false)) henkan.v.push(temp.i71[1][0]);
        }
    } //console.log(JSON.parse(JSON.stringify(henkan.v))); 
    if (henkan.v.length == 1 && henkan.v[0] != "トホシ" && henkan.v[0] != "トウホ4") {
        temp.i72 = ["ネムロ2","ハコタ2","カシイ2","ナリタ2","トウホ2","チクヒ2","オサヒ2","オオサ2","カコシ2","シンエ3"];
        temp.i722 = ["","ハコタ","カシイ","ナリタ","トウホ","","","オオサ1","",""]; 
        for (let i = 0;i < temp.i72.length;i++) {
            if (temp.i71[0].includes(temp.i72[i]) && temp.i71[1].includes(temp.i72[i])) {
                henkan.v[0] = temp.i72[i];
                break;
            } else if (temp.i722[i] == "") continue; 
            else if (temp.i71[0].includes(temp.i722[i]) && temp.i71[1].includes(temp.i722[i])) {
                henkan.v[0] = temp.i722[i];
                break;
            }
        } if (temp.i71[0][0] == "ハコタ" && temp.i71[0][1] == "ハコタ2" && temp.i71[1][0] == "ハコタ" && temp.i71[1][1] == "ハコタ2") henkan.v[0] = "ハコタ";
        else if (temp.i71[0][0] == "ナカサ" && temp.i71[0][1] == "ナカサ2" && temp.i71[1][0] == "ナカサ" && temp.i71[1][1] == "ナカサ2") henkan.v[0] = "ナカサ";
    } return henkan.v.join('-');
};function getIsDuplicate(arr1, arr2) {
  return [...arr1, ...arr2].filter(item => arr1.includes(item) && arr2.includes(item));
};henkan.space = (fst,fin) => {
    let dst3 = auto.f.ex4(fst,fin);
    console.log(dst3);
    if (dst3.length > 0) {
        return dst3.join('-');
    }
    temp.fst = {d:[],l:[],l2:{}};
    temp.fin = {d:[],l:[],l2:{}};
    for (let i = 0;i < sta.allkana2.length;i++) {
        temp.i70 = [sta.kana[sta.allkana2[i]].sta.find((e) => e[0] == fst || e[1] == fst || e[2] == fst),sta.kana[sta.allkana2[i]].sta.find((e) => e[0] == fin || e[1] == fin || e[2] == fin)]
        if (temp.i70[0] != void 0) {
            temp.fst.d = JSON.parse(JSON.stringify(temp.i70[0]));
            temp.fst.l.push(sta.allkana2[i]);
        } if (temp.i70[1] != void 0) {
            temp.fin.d = JSON.parse(JSON.stringify(temp.i70[1]));
            temp.fin.l.push(sta.allkana2[i]);
        }
    }
    temp.i71 = getIsDuplicate(temp.fst.l,temp.fin.l);
    if (temp.i71.length > 0) return temp.i71[0];
    else {
        for (let i = 0;i < temp.fst.l.length;i++) temp.fst.l2[temp.fst.l[i]] = sta.kana[temp.fst.l[i]].sta.filter((e) => e[3] !== false && Array.isArray(e[3]));
        for (let i = 0;i < temp.fin.l.length;i++) temp.fin.l2[temp.fin.l[i]] = sta.kana[temp.fin.l[i]].sta.filter((e) => e[3] !== false && Array.isArray(e[3]));
        temp.i72 = {fst:Object.keys(temp.fst.l2),fin:Object.keys(temp.fin.l2)};
        for (let i = 0;i < temp.i72.fst.length;i++) {
            for (let i2 = 0;i2 < temp.fst.l2[temp.i72.fst[i]].length;i2++) {
                temp.i73 = getIsDuplicate(temp.fst.l2[temp.i72.fst[i]][i2][3],temp.i72.fin);
                if (temp.i73.length > 1) return `${temp.i72.fst[i]}-${temp.i73[0]}`;
            }
        } for (let i = 0;i < temp.i72.fst.length;i++) {
            for (let i2 = 0;i2 < temp.fst.l2[temp.i72.fst[i]].length;i2++) {
                for (let i3 = 0;i3 < temp.i72.fin.length;i3++) {
                    for (let i4 = 0;i4 < temp.fin.l2[temp.i72.fin[i3]].length;i4++) {
                        temp.i73 = getIsDuplicate(temp.fst.l2[temp.i72.fst[i]][i2][3],temp.fin.l2[temp.i72.fin[i3]][i4][3]);
                        if (temp.i73.length > 1) return `${temp.i72.fst[i]}-${temp.i73[0]}-${temp.i72.fin[i3]}`;
                    }
                }
            }
        }
    } return '生成できませんでした';
};
//d2.js
class MinHeap {
  constructor() { this.h = []; }
  push(n, d) { this.h.push({ n, d }); this._up(this.h.length - 1); }
  _up(i) {
    while (i > 0) {
      const p = (i - 1) >> 1;
      if (this.h[p].d <= this.h[i].d) break;
      [this.h[p], this.h[i]] = [this.h[i], this.h[p]];
      i = p;
    }
  }
  pop() {
    if (!this.h.length) return null;
    const top = this.h[0];
    const last = this.h.pop();
    if (this.h.length) { this.h[0] = last; this._down(0); }
    return top;
  }
  _down(i) {
    const n = this.h.length;
    while (true) {
      let l = i * 2 + 1, r = i * 2 + 2, s = i;
      if (l < n && this.h[l].d < this.h[s].d) s = l;
      if (r < n && this.h[r].d < this.h[s].d) s = r;
      if (s === i) break;
      [this.h[s], this.h[i]] = [this.h[i], this.h[s]];
      i = s;
    }
  }
}

function isAllowedSection(fareCode) {
  if (fareCode == null) return false;
  const area = Math.floor(fareCode / 100);
  return area === 1 || area === 2 || area === 3 || area === 4;
}
function isAllowedESection (fareCode) {
  if (fareCode == null) return false;
  const fareCode2 = Math.floor(fareCode / 100);
  return fareCode2 === 3;
}
function isAllowedQSection (fareCode) {
  if (fareCode == null) return false;
  const fareCode2 = Math.floor(fareCode % 100);
  return fareCode2 === 61;
}


const nodes = {};

// --- グラフ構築（i のみ参照、i が OK なら逆方向も登録） ---
for (const lineCode in sta.kana) {
  const line = sta.kana[lineCode];
  const sta2 = line.sta;

  for (let i = 0; i < sta2.length; i++) {
    const s = [...sta2[i]];
    const id = s[0]; // ★ 事務管理コード

    if (!nodes[id]) nodes[id] = { edges: [] };

    const fareCode = s[6];

    if (isAllowedSection(fareCode)) {

      if (i + 1 < sta2.length) {
        const t = structuredClone(sta2[i + 1]);
        const tid = t[0];

        let dist,dist2;
        if (typeof s[5] === "number" && typeof t[5] === "number") {
          dist = Math.abs(t[5] - s[5]);
          //dist2 = Math.abs((t[4] ?? 0) - (s[4] ?? 0));
        } else {
          dist = Math.abs((t[4] ?? 0) - (s[4] ?? 0));
        }

        // i → i+1
        nodes[id].edges.push({
          to: tid,
          dist,
          lineCode,
          fromSta: s
        });
        //t[6] = s[6];
        // i+1 → i（逆方向も許容）
        if (!nodes[tid]) nodes[tid] = { edges: [] };
        nodes[tid].edges.push({
          to: id,
          dist,
          lineCode,
          fromSta: t
        });
        nodes[tid].edges[nodes[tid].edges.length - 1].fromSta[6] = [...s][6]; //区間区分コードは順方向のもので置換
      }
    }
  }
}

function dst(startId, goalId,es,qs) {　//es関連は、大阪電車特定区間完結で経路を構成できる場合で、かつそれが最短経路でなく、かつ大阪電車特定区間経由のほうが安くなる場合の補正コード
  if (!nodes[startId] || !nodes[goalId]) return {lines:[]};
  // --- Dijkstra ---
  let es2 = "";
  let qs2 = "";
  if (es !== true && nodes[startId].edges.some(e => isAllowedESection(e.fromSta[6])) && nodes[goalId].edges.some(e => isAllowedESection(e.fromSta[6]))) es2 = dst(startId,goalId,true);
  else if (qs != 1 && nodes[startId].edges.some(e => isAllowedQSection(e.fromSta[6])) && nodes[goalId].edges.some(e => isAllowedQSection(e.fromSta[6]))) qs2 = dst(startId,goalId,false,1);
  const dist = {};
  const prev = {};
  const prevEdge = {};
  const heap = new MinHeap();

  for (const id in nodes) {
    dist[id] = Infinity;
    prev[id] = null;
    prevEdge[id] = null;
  }

  dist[startId] = 0;
  heap.push(startId, 0);

  while (true) {
    const top = heap.pop();
    if (!top) break;
    const u = top.n;
    const d = top.d;

    if (d > dist[u]) continue;
    if (u === goalId) break;

    for (const e of nodes[u].edges) {
      if (es === true && isAllowedESection(e.fromSta[6]) == false) continue;
      else if (qs == 1 && isAllowedQSection(e.fromSta[6]) == false) continue;
      const nd = d + e.dist;
      if (nd < dist[e.to]) {
        dist[e.to] = nd;
        prev[e.to] = u;
        prevEdge[e.to] = e;
        heap.push(e.to, nd);
      }
    }
  }

  if (dist[goalId] === Infinity) return {lines:[]};

  // --- 経路復元 ---
  const stationPath = [];
  const edgePath = [];

  let cur = goalId;
  while (cur) {
    stationPath.push(cur);
    edgePath.push(prevEdge[cur]);
    cur = prev[cur];
  }
  stationPath.reverse();
  edgePath.reverse();
  edgePath.shift();

  // --- 1. edgePath から路線列を抽出 ---
  const rawLines = edgePath
    .filter(e => e && e.lineCode)
    .map(e => e.lineCode);

  // --- 2. 連続する同一路線を圧縮 ---
  const lines = [];
  for (let i = 0; i < rawLines.length; i++) {
    if (i === 0 || rawLines[i] !== rawLines[i - 1]) {
      lines.push(rawLines[i]);
    }
  }

  // --- 3. フラット配列生成（最初だけ3要素、以降2要素） ---
  const flat = [];

  for (let i = 0; i < lines.length - 1; i++) {
    const currentLine = lines[i];
    const nextLine = lines[i + 1];

    for (let j = 0; j < edgePath.length - 1; j++) {
      const eNow = edgePath[j];
      const eNext = edgePath[j + 1];
      if (!eNow || !eNext) continue;

      if (eNow.lineCode === currentLine && eNext.lineCode === nextLine) {
        const adminCode = eNext.fromSta[0];

        if (i === 0) {
          flat.push(currentLine, adminCode, nextLine);
        } else {
          flat.push(adminCode, nextLine);
        }
        break;
      }
    }
  }
  dist[goalId] = customround(dist[goalId]);
    console.log(qs2)
  if (flat.length === 0) flat.push(lines[0]);
  if (typeof es2 === "object" && dist[goalId] < es2.distance && f.fare.kansen.honshu(dist[goalId],4,1) > f.fare.kansen.honshu(es2.distance,4,3)) return es2;
  else if (typeof qs2 === "object" && qs2.lines.length > 0 && dist[goalId] < qs2.distance && f.fare.q(dist[goalId],dist[goalId],3) > f.fare.q(qs2.distance,qs2.distance,2)) return qs2;
  else return {
    distance: dist[goalId],
    stations: stationPath,
    lines: flat
  };
}


//main.js（index.html相当）
try {
    if (typeof gakunyu == 'undefined') {
        var gakunyu = {tf:false}; //意図的にvar型で宣言、グローバル化するため
    }
} catch (e) {
    console.error(e);
}
let sets = {r:true,rk6:false};
let f = {fare:{kansen:{}},dom:{}};
let temp = {d2:'',option:'',select:"",sf:[[0,""],[0,""]],i33:[0,0],hatsueki:false,k89k:0};
temp.sf2 = [[139901,"札幌市内"],[239901,"仙台市内"],[449901,"東京都区内"],[449902,"東京山手線内"],[449903,"横浜市内"],[539901,"名古屋市内"],[619902,"京都市内"],[619901,"大阪市内"],[619903,"神戸市内"],[809901,"広島市内"],[919901,"北九州市内"],[919902,"福岡市内"],[619910,"大阪・新大阪"]];
temp.sfcity = [130124,231035,440101,440101,440114,530116,610116,610130,610145,800613,910106,910127];
let data2 = [];//data2には入力された経路等の情報を入力
let [data3,data4] = [[],[]];//経由した駅を入力、data3はそのまま、data4は新幹線の場合在来線の駅を入力
let data5 = {};//data5は経由駅入力
let [mode,ptype] = [1,0];//ptypeの0は大人,1は小児,2は学割
let info = {v:[],box:{}};
let taneki = [false,false];
let hosei70 = false;
/*let url = {t1: window.location.href.indexOf('?'),t2:window.location.href.indexOf('#'),t3:window.location.href.length};
if (url.t1 < url.t3 && url.t1 > 0) url.t3 = url.t1;
if (url.t2 < url.t3 && url.t2 > 0) url.t3 = url.t2;
url = { f: {}, d: window.location.href.slice(0, url.t3), web: location.pathname.replace("index.html", "") };
url.dd = window.location.href.slice(0,url.t3);
if (url.d.substring(0, 4) == "file") {
    url.d = "https://tatebori.static.jp";
    url.web = url.d + "/f/2026/";
} else url.d = url.d.replace("index.html", "");*/
let guide = {m:0,di:false};
let setting = {f:{},gm:false};
let kaitaichi = {m:true};
let yano = {m:true}; //矢野発着で、かつ須波経由となる場合
let exp = {};
let grouptype = {tf:false,time:1,member:{a:0,b:0}};
let s = {tax:1.1};
let k114 = { r: 0, t: {}, f: {}, ok: true ,t2:{tf:true},ok2:true}; //ok2はマルス非対応の特定都区市内の場合
let ptmap3 = ["大人","小児","学割","JR東日本株優4割引","JR東海株優2割引","JR東海株優1割引","JR西日本株優5割引","障害者割引","[小]障害者割引","[小]東株優4割引","[小]海株優2割引","[小]海株優1割引","[小]西株優5割引","団体"];
let ptmap4 = ["大人","小児","学割","JR東日本株主優待割引","JR東海株主優待（２割引）","JR東海株主優待（１割引）","JR西日本株主優待割引","障害者割引","障害者割引（小児）","JR東日本株主優待割引（小児）","JR東海株主優待（２割引／小児）","JR東海株主優待（１割引／小児）","JR西日本株主優待割引（小児）","団体"];
let ekabusha = ["2200","2501","2504","3711","4559","4687","4690","5566","5570","5572"];
let toku2 = new Array(3);
toku2[0] = {
    sta:441081,
    sta2:441018,
    sfc:2,
    k:[["トウホ",411034],["タカサ",411401],["シヨシ",411407],["ホクシ",411407],["カワコ",442301],["トホシ",411008]],
    kiro:0.9,
    mes:["埼京線","東北線"],
    dsta:[441014], //経由禁止駅。南浦和を経由する場合は規程109条の対象。
};
toku2[1] = {
    sta:441080,
    sta2:441018,
    sfc:2,
    k:[["トウホ",411034],["タカサ",411401],["シヨシ",411407],["ホクシ",411407],["カワコ",442301],["トホシ",411008]],
    kiro:0.9,
    mes:["埼京線","東北線"],
    dsta:[441014],
};
toku2[2] = {
    sta:440164,
    sta2:440111,
    sfc:2,
    k:[["トウカ",440112]], //鶴見から新子安方面以外に抜ける場合が東京都区内を２回通るか武蔵小杉で重複するため
    kiro:2.9,
    mes:["品鶴線","東海道線"]
};let toku3 = [440501,441001,441002,441003,441004,441005,441031,441010,530146,530113,530114,530115,530524,530142,530116,610115,610116,610118,610153,610129,610155,910103,910106,9107,910141,910108,910110,910152,910111,910113,910114,910115,910122,910146,910123,910156,910125,910126,910127,910128,910143,910129];
info.add = (type,string,string2,string3) => {
    if (type == 1) string += "間分岐駅通過特例";
    else if (type == 2) string += `を${string2}経由で計算`;
    else if (type == 3) string += `-${string2}間に大人${string3}円を加算`;
    info.v.push([type,string]);
};info.reset = () => {
    info.v = [];
};info.display = () => {
;
};
let shkey = {tf:true};
shkey.f = (v) => {
    shkey.tf = v;
    localStorage.setItem("shkey", shkey.tf);
}
Object.defineProperty(Number.prototype, 'numtoarr', {
    get: function () {
        temp.a1 = this.toString();
        return function () {
            if (temp.a1.length == 2) temp.a1 = "0" + temp.a1;
            temp.a2 = [temp.a1[0] - 0,temp.a1[1] - 0,temp.a1[2] - 0,temp.a1 - 0];
            return temp.a2;
        };
    }
}); Object.defineProperty(String.prototype, 'numtoarr', {
    get: function () {
        temp.a1 = this.toString();
        return function () {
            if (temp.a1.length == 2) temp.a1 = "0" + temp.a1;
            temp.a2 = [temp.a1[0] - 0,temp.a1[1] - 0,temp.a1[2] - 0,temp.a1 - 0];
            return temp.a2;
        };
    }
});f.fare.d = (d) => {
    temp.d = [0,0,0];
    if (d < 601) {
        if (temp.d2 % 20 == 0) temp.d3 = temp.d2 - 10;
        else temp.d3 = temp.d2 - temp.d2 % 20 + 10;
    } else if (temp.d2 % 40 == 0) temp.d3 = temp.d2 - 20;
    else temp.d3 = temp.d2 - temp.d2 % 40 + 20;
    if (d < 301) temp.d[2] = temp.d3;
    else if (d < 601) {
        temp.d[2] = 300;
        temp.d[1] = temp.d3 - 300;
    } else temp.d = [temp.d3 - 600,300,300];
    return 0;
};f.fare.kansen.honshu = (d,p,c) => {
    d = Math.ceil(customround(d));
    [temp.d2,temp.d3] = [d,0];
    if (d > 100) f.fare.d(d);
    //c=1なら幹線、2なら地方交通線
    if ((p == 2 || p == 3 || p == 4) && c == 1) { //本州3社の幹線の場合
        if (d < 101) {
            for (let i = 0;i < data.main.length;i++) {
                if (data.main[i][0] <= d && data.main[i][1] >= d) {
                    temp.d2 = data.main[i][p + 1];
                    break;
                }
            }
        } else {
            if (p == 2) {
                temp.d2 = (Math.round((temp.d[0] * 7.05 + temp.d[1] * 13.45 + temp.d[2] * 16.96).toFixed(3) / 100)) * 100;
                temp.d2 = (Math.ceil((temp.d2 * s.tax / 10).toFixed(3))) * 10;
                /*if (temp.d2 == 3960) temp.d2 = 3850;
                else if (temp.d2 == 4290) temp.d2 = 4180;
                else if (temp.d2 == 6050) temp.d2 = 5940;
                else if (temp.d2 == 6380) temp.d2 = 6270;
                else if (temp.d2 == 8140) temp.d2 = 8030;
                else if (temp.d2 == 12100) temp.d2 = 11990;
                else if (temp.d2 == ) temp.d2 = 17270;
                else if (temp.d2 == ) temp.d2 = 20680;
                else if (temp.d2 == ) temp.d2 = 24090;
                else if (temp.d2 == ) temp.d2 = 27500;
                else if (temp.d2 == ) temp.d2 = */
                if ([3960,4290,6050,6380,8140,12100,17380,20790,24200,27610,32890,36300,39710,43120].includes(temp.d2)) temp.d2 -= 110;
            } else {
                temp.d2 = (Math.round((temp.d[0] * 7.05 + temp.d[1] * 12.85 + temp.d[2] * 16.20) / 100)) * 100;
                temp.d2 = (Math.round(temp.d2 * s.tax / 10))*10;
            }
        }
    } else if ((p == 2 || p == 3 || p == 4) && c == 2) { //本州3社の地方交通線
        for (let i = 0;i < data.chiho.length;i++) {
            if (data.chiho[i][0] <= d && data.chiho[i][1] >= d) {
                temp.d2 = data.chiho[i][p + 1];
                break;
            }
        }
    } else if ((p == 2 || p == 4) && c == 3) { //東京・大阪電車特定区間
        if (d < 101) {
            for (let i = 0;i < data.main.length;i++) {
                if (data.main[i][0] <= d && data.main[i][1] >= d) {
                    if (p == 2) temp.d2 = data.main[i][10];
                    else if (p == 4) temp.d2 = data.main[i][11];
                    break;
                }
            }
        } else if (d < 301) {
            if (p == 2) {
                temp.d2 = Math.round(temp.d[2] * 15.30 / 100) * 100 + Math.ceil(temp.d[2] * 1.530 / 10) * 10;
                temp.d2 += 10;//鉄道バリアフリー料金
            } else if (p == 4) {
                temp.d2 = Math.round(temp.d[2] * 15.50 / 100) * 100 + Math.round(temp.d[2] * 1.550 / 10) * 10;
                temp.d2 += 10;//鉄道バリアフリー料金
            }
        } else if (d < 601) {
                    if (p == 4) {
                        temp.d2 = Math.round((temp.d[2] * 15.50 + (temp.d[1]) * 12.30) / 100) * 100 + Math.round((temp.d[2] * 1.550 + temp.d[1] * 1.23)/ 10) * 10;
                        temp.d2 += 10;//鉄道バリアフリー料金
                    }
                } else {
            console.log("電車特定区間内の301km以上の運賃表が存在しません。");
            temp.d2 = undefined;
        }
    } else if (c == 4) { //東京山手線内
        if (d > 35) {
            console.log("東京山手線内の36km以上の運賃表が存在しません。");
            temp.d2 = undefined;
        } else {
            for (let i = 0;i < data.main.length;i++) {
                if (data.main[i][0] <= d && data.main[i][1] >= d) {
                    temp.d2 = data.main[i][12];
                    break;
                }
            }
        }
    } //console.log(temp.d2);
    return temp.d2;
};f.fare.d2 = (d) => {
    temp.d = [0,0,0,0];
    if (d < 601) {
        if (temp.d2 % 20 == 0) temp.d3 = temp.d2 - 10;
        else temp.d3 = temp.d2 - temp.d2 % 20 + 10;
    } else if (temp.d2 % 40 == 0) temp.d3 = temp.d2 - 20;
    else temp.d3 = temp.d2 - temp.d2 % 40 + 20;
    if (d < 201) temp.d[3] = temp.d3;
    else if (d < 301) temp.d = [0,0,temp.d3 - 200,200];
    else if (d < 601) temp.d = [0,temp.d3 - 300,100,200];
    else temp.d = [temp.d3 - 600,300,100,200];
    return 0;
};f.fare.hokkaido = (d,c) => {
    d = Math.ceil(customround(d));
    [temp.d2,temp.d3] = [d,0];
    if (c == 1) {
        if (d > 100) f.fare.d2(d);
        if (d < 101) {
            for (let i = 0;i < data.main.length;i++) {
                if (data.main[i][0] <= d && data.main[i][1] >= d) {
                    temp.d2 = data.main[i][2];
                    break;
                }
            }
        } else if (temp.d3 == 150) temp.d2 = 3520;
        else if (temp.d3 == 330) temp.d2 = 6820; 
        else if (temp.d3 == 860) temp.d2 = 12650;
        else {
            temp.d2 = (Math.round((temp.d[0] * 7.05 + temp.d[1] * 12.83 + temp.d[2] * 16.36 + temp.d[3] * 21.16) / 100))*100;
            temp.d2 = (Math.round(temp.d2 * s.tax / 10))*10;
        }
    } else if (c == 2) {
        if (d < 1201) {
            for (let i = 0;i < data.chiho.length;i++) {
                if (data.chiho[i][0] <= d && data.chiho[i][1] >= d) {
                    temp.d2 = data.chiho[i][2];
                    break;
                }
            }
        } else console.log("1201km以上のJR北海道の地方交通線の運賃表が存在しません。");
    } return temp.d2;
};f.fare.shikoku = (d,d2,c) => {
    [d,d2] = [Math.ceil(cr(d)),Math.ceil(cr(d2))];
    [temp.d2,temp.d3] = [d2,0];
    if (d2 < 101) {
        for (let i = 0;i < data.main.length;i++) {
            if (data.main[i][0] <= d2 && data.main[i][1] >= d2) {
                temp.d2 = data.main[i][6];
                break;
            }
        }
    } else if (d2 > 100)  {
        if (d2 == 150) return 3190;
        f.fare.d2(d2);
        temp.d2 = (Math.round((temp.d[0] * 7.05 + temp.d[1] * 12.85 + temp.d[2] * 16.20 + temp.d[3] * 19.20) / 100))*100;
        temp.d2 = (Math.round(temp.d2 * s.tax / 10))*10;
    }
    return temp.d2;
};f.fare.q = (d,d2,c) => { //d2は運賃計算キロ
    d = Math.ceil(cr(d));
    d2 = Math.ceil(cr(d2));
    [temp.d2,temp.d3] = [d2,0];
    if (d2 > 100) f.fare.d(d2);
    if (c == 2) { //地方交通線なら
        for (let i = 0;i < data.qtokutei.length;i++) {
            if (data.qtokutei[i][0] == d2 && (data.qtokutei[i][1] == d || data.qtokutei[i][1] == "")) return data.qtokutei[i][2];
        } 
    } else if (c == 3) {
        if (d == 3 && d2 == 4) return 210;
        else if (d == 10 && d2 == 11) return 320;
    } if (d2 < 101) {
        for (let i = 0;i < data.main.length;i++) {
            if (data.main[i][0] <= d2 && data.main[i][1] >= d2) {
                temp.d2 = data.main[i][7];
                break;
            }
        }
    }/* else if (d == 150) temp.d2 = 3520;
    else if (d == 330) temp.d2 = 6820; 
    else if (d == 860) temp.d2 = 12650;*/
    else {
        temp.d2 = (Math.round((temp.d[2] * 19.75 + temp.d[1] * 12.85 + temp.d[0] * 7.05) / 100)) * 100;
        temp.d2 = (Math.round(temp.d2 * 1.1 / 10))*10;
        for (let i = 0;i < data.qtokutei_k.length;i++) {
            if (data.qtokutei_k[i][0] <= d2 && data.qtokutei_k[i][1] >= d2) {
                temp.d2 = data.qtokutei_k[i][2];
                break;
            }
        }
    } return temp.d2;
};
f.fare.kasan = (d,p) => {
    d = Math.ceil(cr(d));
    [temp.d2,temp.d3] = [d,0];
    for (let i = 0;i < data.kasan.length;i++) {
        if (data.kasan[i][0] <= d && data.kasan[i][1] >= d) {
            if (p == 1) temp.d2 = data.kasan[i][2];
            else if (p == 5) temp.d2 = data.kasan[i][3];
            else if (p == 6) temp.d2 = data.kasan[i][4];
            break;
        }
    }
    if (temp.d2 == undefined) temp.d2 = 0;
    return temp.d2;
};f.valid = (di) => {
    temp.di2 = Math.ceil(cr(di));
    temp.k89k = (temp.c?.k89) ? 1.2 : 0;
    //console.log(temp.k89k);
    if (di == void 0) {
        if (data2.length == 0) return ["-", "経路未入力のため", void 0];
        else calc(1);
        if (data2[0].line == "6067" || data2.at(-1).line == "6067") { //自動車線は別で実装しとく
            temp.sres2 = 0;
            for (let i = 0;i < temp.c.skiro.length;i++) if (temp.c.skiro[i].length < 3 || temp.c.skiro[i][3] != "6067") temp.sres2 += Math.ceil(customround(temp.c.skiro[i][0]));
            di = customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] + temp.sres2 + temp.k89k);
            temp.di2 = Math.ceil(customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] + temp.sres[0] + temp.k89k));
            if (temp.di2 < 101 && di < 101) return [1,"",false];
            else if (temp.di2 >= 101 && Math.ceil(customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] + temp.k89k)) < 101) return [2,"",true];
            else return [Math.ceil(customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) / 200 + 1) + 1,"旅客連絡運輸規則第75条第1号イ(イ)b参照",true]
        } else {
            if (temp.c.flag[5]) {
                //下記の条件分岐はIGRと青い森完結のときの除外用コード
                if ((!((data2.length == 2 && ((data2[0].line == "2501" && data2[1].line == "2504") || (data2[0].line == "2504" && data2[1].line == "2501"))) || (data2.length == 1 && data2[0].line == "2504")))) {
                    if (temp.c.skiro.length > 2 && temp.c.skiro.some(e => e[2] == "4559"));
                    else if ((data2.length == 1 && data2[0].line.typec() == 2) || data2.length == temp.c.skiro.length) return [1,"社線完結のため",false];
                    else return [1, "大都市近郊区間内完結のため", false];
                }
            } temp.sres2 = 0;
            for (let i = 0;i < temp.c.skiro.length;i++) temp.sres2 += Math.ceil(customround(temp.c.skiro[i][0]));
            di = customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] + temp.sres2 + temp.k89k);
            temp.di2 = Math.ceil(customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] + temp.sres[0] + temp.k89k));
        }
        //console.log(temp.di2);
    } di = Math.ceil(di);
    if (temp.di2 < 101) {
        if (di < 101 || sets.rk6 != true) return [1, "", false];
        else return [Math.ceil(di / 200 + 1),"旅客連絡運輸規則第6条によりJRと社ごとに切り上げ",true];
    } else return [Math.ceil(((sets.rk6 != true) ? temp.di2 : di) / 200 + 1), "", true];
};
const htmlToNode = (str) => document.createRange().createContextualFragment(str);
function enter (value,type,sort,s2) {//typeが0なら路線の変更、１なら駅の変更、sortはhtmlnodeを編集するかどうか,s2:[select:[路線カナコード,路線選択番号],select0:[],select1:[]]  enter(2,1,1,[["チユト"],[442203],[442204,9]]);//駅変更の例
    if (sort == undefined) {
        if (value == 0 && type == 1) {
            if (data2.length == 0) return false;
            else temp.select = document.getElementsByClassName("line2")[0];
        } else if (type == 0) temp.select = document.getElementsByClassName("line2")[value];
        else if (type == 1) temp.select = document.getElementsByClassName("line2")[value - 1];
        temp.selectedIndex2 = temp.select.selectedIndex;
        temp.select = temp.select.options[temp.selectedIndex2].value;
    } else {
        if (value == 0 && type == 1) {
            try {
                document.getElementsByClassName("sta")[0].querySelector(`option[value="${s2[1][0]}"]`).selected = true;
            } catch (e) { //私鉄とJRで事務管理コードが異なる場合
                toho: for (let i2 = 0;i2 < sta.allskana.length;i2++) {
                    //console.log(262722772)
                    for (let i3 = 0;i3 < sta.skana[sta.allskana[i2]].sta.length;i3++) {
                        if (sta.skana[sta.allskana[i2]].sta[i3][0] === s2[1][0]) {
                            try {
                            document.getElementsByClassName("sta2")[0].querySelector(`option[value="${sta.skana[sta.allskana[i2]].sta[i3][6]}"]`).selected = true;} catch (e) {
                            if (sta.skana[sta.allskana[i2]].sta.length > i3 + 1) continue;
                            }
                            break toho;
                        }
                    }
                }
            } return false;
        } temp.select = s2[0][0];
    } temp.skanatf = isNaN(parseFloat(temp.select));//trueならJR、falseなら私鉄
    if (mode == 0/*  || (type == 0 && document.getElementsByClassName("sta2").length == 0)*/) {
        if (type == 0) {
            /*if (sort == 0) document.getElementsByClassName("line2")[value].querySelector(`option[value="${temp.select}"]`).selected = true;
            document.getElementsByClassName("selectline")[0].appendChild(htmlToNode(`<div class="sta" style="top:20px;"><select name="sta" class="sta2" onchange="enter(0,1)"><option value="" hidden>駅を選択</option></select></div>`));
            document.getElementsByClassName("selectline")[0].appendChild(htmlToNode(`<div class="sta" style="top:60px;"><select name="sta" class="sta2" onchange="enter(1,1)"><option value="" hidden>駅を選択</option></select></div>`));*/
            if (temp.skanatf) {
                for (let value2 of sta.kana[temp.select].sta) {
                    temp.option = document.createElement("option");
                    temp.option.text = value2[1];
                    temp.option.value = value2[0];
                    temp.option2 = temp.option.cloneNode(true);
                    document.getElementsByClassName("sta2")[0].appendChild(temp.option);
                    document.getElementsByClassName("sta2")[1].appendChild(temp.option2);
                }
            } else {
                for (let value2 of sta.skana[temp.select].sta) {
                    temp.option = document.createElement("option");
                    temp.option.text = value2[1];
                    if (value2[6] === false || /2200|2218/.test(temp.select)) temp.option.value = value2[0];
                    else temp.option.value = value2[6];
                    temp.option2 = temp.option.cloneNode(true);
                    document.getElementsByClassName("sta2")[0].appendChild(temp.option);
                    document.getElementsByClassName("sta2")[1].appendChild(temp.option2);
                }
            } mode = 1;
        }
    } else {
        if (type == 1){
            if (sort != undefined) {
                temp.select0 = s2[1][0];
                temp.selectedIndex = [,s2[2][1]];
                temp.select1 = s2[2][0];
                //console.log(s2[2][0]);
                try {if (sort == 0) document.getElementsByClassName("sta2")[value].querySelector(`option[value="${s2[2][0]}"]`).selected = true;}
                catch (e) { //私鉄とJRで事務管理コードが異なる場合
                    toho: for (let i2 = 0;i2 < sta.allskana.length;i2++) {
                        for (let i3 = 0;i3 < sta.skana[sta.allskana[i2]].sta.length;i3++) {
                            if (sta.skana[sta.allskana[i2]].sta[i3][0] == s2[2][0]) {
                                document.getElementsByClassName("sta2")[value].querySelector(`option[value="${sta.skana[sta.allskana[i2]].sta[i3][6]}"]`).selected = true;
                                break toho;
                            }
                        }
                    }
                }
                //enter(2,1,0,[["ソウフ2",0],[431203,],[441001,1]]);
            } else if (value == 0) {
                temp.select0 = document.getElementsByClassName("sta2")[0];
                temp.selectedIndex = [temp.select0.selectedIndex,""];
                temp.select0 = temp.select0.options[temp.select0.selectedIndex].value;
                temp.select1 = document.getElementsByClassName("sta2")[1];
                temp.selectedIndex[1] = temp.select1.selectedIndex - 1;
            } else {
                temp.select0 = document.getElementsByClassName("sta2")[value - 1];
                temp.selectedIndex = [temp.select0.selectedIndex,];
                temp.select0 = temp.select0.options[temp.select0.selectedIndex].value;
                temp.select1 = document.getElementsByClassName("sta2")[value];
                temp.selectedIndex[1] = temp.select1.selectedIndex - 1;
                temp.select1 = temp.select1.options[temp.select1.selectedIndex].value;
            }
            if ((sta.skana6?.[temp.select0] ?? temp.select0) != (sta.skana6?.[temp.select1] ?? temp.select1)) {
                if (data2.length >= value && value != 0 && sort != 1) {
                    data2 = data2.slice(0,value - 1);
                    while (value < document.getElementsByClassName("sta2").length - 1) {
                        document.getElementsByClassName("sta")[document.getElementsByClassName("sta").length - 1].remove();
                    } while (value < document.getElementsByClassName("line2").length) {
                        document.getElementsByClassName("line")[document.getElementsByClassName("line").length - 1].remove();
                    }
                } else if (sort == 1) data2 = data2.slice(0,value - 1);
                temp.i1 = '';
                if (temp.skanatf) { 
                    for (let i = 0;i < sta.kana[temp.select].sta.length;i++) {
                        if (sta.kana[temp.select].sta[i][0] == temp.select0) {
                            temp.i1 = i;
                            break;
                        }
                    } if (temp.selectedIndex[1] < temp.i1) {
                        temp.i2 = JSON.parse(JSON.stringify(sta.kana[temp.select].sta)).slice(temp.selectedIndex[1],temp.i1 + 1).reverse();
                        for (let i = 0;i < temp.i2.length;i++) {
                            if (i == temp.i2.length - 1) temp.i2[i][6] = undefined;
                            else temp.i2[i][6] = temp.i2[i + 1][6];
                        }
                        data2.push({sta:temp.i2,line:temp.select,skanatf:true});//[発駅、着駅、路線カナコード]
                    } else data2.push({sta:JSON.parse(JSON.stringify(sta.kana[temp.select].sta)).slice(temp.i1,(temp.selectedIndex[1] + 1)),line:temp.select,skanatf:true});//[発駅、着駅、路線カナコード]
                    if (/[567]/.test(data2[data2.length - 1].sta[0][6].numtoarr()[0]) || temp.select == "シンカ") {
                        data2[data2.length - 1].sta2 = [];
                        if (temp.select == "トホシ") {
                            temp.b1 = JSON.parse(JSON.stringify(sta.kana["トウホ"].sta.concat(sta.kana["トホシ"].sta.slice(18,sta.kana["トホシ"].sta.length))));
                            for (let i = 0;i < data2[data2.length - 1].sta.length - 1;i++) {
                                temp.b2 = new Array(2);
                                for (let i2 = 0;i2 < temp.b1.length;i2++) {
                                    if (temp.b1[i2][0] == data2[data2.length - 1].sta[i][0]) temp.b2[0] = i2;
                                    else if (temp.b1[i2][0] == data2[data2.length - 1].sta[i + 1][0]) temp.b2[1] = i2;
                                } if (temp.b2[0] === undefined || temp.b2[1] === undefined) data2[data2.length - 1].sta2.push(data2[data2.length - 1].sta[i]);
                                else if (temp.b2[0] > temp.b2[1]) data2[data2.length - 1].sta2.push(...temp.b1.slice(temp.b2[1] + 1,temp.b2[0] + 1).reverse());
                                else data2[data2.length - 1].sta2.push(...temp.b1.slice(temp.b2[0],temp.b2[1]));
                            } if (temp.b2[1] === undefined) data2[data2.length - 1].sta2.push(data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1]);
                            else data2[data2.length - 1].sta2.push(temp.b1[temp.b2[1]]);
                        } else if (temp.select == "シヨシ") {
                            temp.b1 = JSON.parse(JSON.stringify(sta.kana["トウホ"].sta.slice(0,17).concat(sta.kana["タカサ"].sta,sta.kana["シヨエ"].sta,sta.kana["シンエ"].sta.slice(sta.kana["シンエ"].sta.findIndex((e) => e[0] == 301129) + 1,sta.kana["シンエ"].sta.length))));
                            for (let i = 0;i < data2[data2.length - 1].sta.length - 1;i++) {
                                temp.b2 = new Array(2);
                                for (let i2 = 0;i2 < temp.b1.length;i2++) {
                                    if (temp.b1[i2][0] == data2[data2.length - 1].sta[i][0]) temp.b2[0] = i2;
                                    else if (temp.b1[i2][0] == data2[data2.length - 1].sta[i + 1][0]) temp.b2[1] = i2;
                                } if (temp.b2[0] === undefined || temp.b2[1] === undefined) data2[data2.length - 1].sta2.push(data2[data2.length - 1].sta[i]);
                                else if (temp.b2[0] > temp.b2[1]) data2[data2.length - 1].sta2.push(...temp.b1.slice(temp.b2[1] + 1,temp.b2[0] + 1).reverse());
                                else data2[data2.length - 1].sta2.push(...temp.b1.slice(temp.b2[0],temp.b2[1]));
                            } if (temp.b2[1] === undefined) data2[data2.length - 1].sta2.push(data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1]);
                            else data2[data2.length - 1].sta2.push(temp.b1[temp.b2[1]]);
                        } else {
                            temp.i26 = true;
                            if (temp.select == "シンカ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["トウカ"].sta.slice(2,-1).concat(sta.kana["サンヨ"].sta,sta.kana["カコシ"].sta.slice(3,sta.kana["カコシ"].sta.length))));
                            else if (temp.select == "ホクシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["トウホ"].sta.slice(0,17).concat(sta.kana["タカサ"].sta)));
                            else if (temp.select == "キタシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["ホクシ"].sta));
                            else if (temp.select == "キユシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["カコシ"].sta));
                            else if (temp.select == "ニキシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["ナカサ"].sta));
                            else if (temp.select == "カタシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["オウウ"].sta));
                            else temp.i26 = false;
                            if (temp.i26) {
                                for (let i = 0;i < data2[data2.length - 1].sta.length - 1;i++) {
                                    temp.b2 = new Array(2);
                                    for (let i2 = 0;i2 < temp.b1.length;i2++) {
                                        if (temp.b1[i2][0] == data2[data2.length - 1].sta[i][0] || (data2[data2.length - 1].sta[i][6].toString().length == 7 && temp.b1[i2][0] == data2[data2.length - 1].sta[i][6])) temp.b2[0] = i2;
                                        else if (temp.b1[i2][0] == data2[data2.length - 1].sta[i + 1][0]) temp.b2[1] = i2;
                                    } if (temp.b2[0] === undefined || temp.b2[1] === undefined) data2[data2.length - 1].sta2.push(data2[data2.length - 1].sta[i]);
                                    else if (temp.b2[0] > temp.b2[1]) data2[data2.length - 1].sta2.push(...temp.b1.slice(temp.b2[1] + 1,temp.b2[0] + 1).reverse());
                                    else data2[data2.length - 1].sta2.push(...temp.b1.slice(temp.b2[0],temp.b2[1]));
                                } if (temp.b2[1] === undefined) data2[data2.length - 1].sta2.push(data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1]);
                                else data2[data2.length - 1].sta2.push(temp.b1[temp.b2[1]]);
                            }
                        }
                    }
                } else {
                    for (let i = 0;i < sta.skana[temp.select].sta.length;i++) {
                        if (sta.skana[temp.select].sta[i][0] == temp.select0 || sta.skana[temp.select].sta[i][6] == temp.select0) {
                            temp.i1 = i;
                            break;
                        }
                    } if (temp.selectedIndex[1] < temp.i1) {
                        temp.i2 = JSON.parse(JSON.stringify(sta.skana[temp.select].sta)).slice(temp.selectedIndex[1],temp.i1 + 1).reverse();
                        data2.push({sta:temp.i2,line:temp.select,skanatf:false,fare:sta.skana[temp.select].fare});//[発駅、着駅、路線カナコード]
                    } else data2.push({sta:JSON.parse(JSON.stringify(sta.skana[temp.select].sta)).slice(temp.i1,(temp.selectedIndex[1] + 1)),line:temp.select,skanatf:false,fare:sta.skana[temp.select].fare});//[発駅、着駅、路線カナコード]
                } if (data2[data2.length - 1].sta[0][0] == 441031) {
                    //console.log(441031)
                    if (data2[data2.length - 1].sta[1][0] == 441010) data2[data2.length - 1].sta[0][4] = 8.2;
                    else data2[data2.length - 1].sta[0][4] = 8.4;
                } else if (data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1][0] == 441031) {
                    //console.log(441031)
                    if (data2.at(-1).sta.at(-2)[0] == 441010) data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1][4] = 8.2;
                    else data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1][4] = 8.4;
                }
                if (sort ==  1) return 0;
                if (temp.skanatf) temp.connect = sta.kana[temp.select];
                else temp.connect = sta.skana[temp.select];
                if (value == 0) data2[0] = data2.pop();
                else if (Array.isArray(temp.connect.sta[temp.selectedIndex[1]][3])) {
                    document.getElementsByClassName("selectline")[0].appendChild(htmlToNode(`<div class="line" style="top:${(data2.length * 40 + 40)}px;"><select class="line2" name="line" onchange="enter(${(data2.length)},0)"><option value="" hidden>路線を選択</option></select></div>`));
                    for (let value2 of temp.connect.sta[temp.selectedIndex[1]][3]) {
                        temp.option = document.createElement("option");
                        temp.option.value = value2;
                        if (isNaN(parseFloat(value2))) temp.option.text = sta.kana[value2].name2;
                        else temp.option.text = sta.skana[value2].name2;
                        document.getElementsByClassName("line2")[document.getElementsByClassName("line2").length - 1].appendChild(temp.option);
                    }
                }
            } else { //路線の発駅と着駅が同じ場合
                if (data2.length >= value && value != 0) {
                    data2 = data2.slice(0,value - 1);
                    while (value < document.getElementsByClassName("sta2").length - 1) document.getElementsByClassName("sta")[document.getElementsByClassName("sta").length - 1].remove();
                    while (value < document.getElementsByClassName("line2").length) document.getElementsByClassName("line")[document.getElementsByClassName("line").length - 1].remove();
                }
            }
            guide.cre(void 0,1);
        } else if (type == 0) {
            if (sort == 0) document.getElementsByClassName("line2")[value].querySelector(`option[value="${temp.select}"]`).selected = true;
            if (data2.length >= value) {
                data2 = data2.slice(0,value);
                while (value < document.getElementsByClassName("sta").length - 1) document.getElementsByClassName("sta")[document.getElementsByClassName("sta2").length - 1].remove();
                while (value < document.getElementsByClassName("line").length - 1) document.getElementsByClassName("line")[document.getElementsByClassName("line2").length - 1].remove();
            } //document.getElementsByClassName("selectline")[0].appendChild(htmlToNode(`<div class="sta" style="top:${(data2.length * 40 + 60)}px;"><select class="sta2" name="sta" onchange="enter(${(data2.length + 1)},1)"><option value="" hidden>駅を選択</option></select></div>`));
            if (value == 0) document.getElementsByClassName("sta2")[0].innerHTML = '<option value="" hidden>駅を選択</option>';
            if (!isNaN(parseFloat(temp.select))){
                for (let value2 of sta.skana[temp.select].sta) {
                    temp.option = document.createElement("option");
                    temp.option.text = value2[1];
                    if (value2[6] === false || /2200|2218/.test(temp.select)) temp.option.value = value2[0];
                    else temp.option.value = value2[6];
                    if (value == 0) {
                        temp.option2 = temp.option.cloneNode(true);
                        document.getElementsByClassName("sta2")[0].appendChild(temp.option2);
                    } document.getElementsByClassName("sta2")[(value - 0 + 1)].appendChild(temp.option);
                }
            } else {
                for (let value2 of sta.kana[temp.select].sta) {
                    temp.option = document.createElement("option");
                    temp.option.text = value2[1];
                    temp.option.value = value2[0];
                    if (value == 0) {
                        temp.option2 = temp.option.cloneNode(true);
                        document.getElementsByClassName("sta2")[0].appendChild(temp.option2);
                    } document.getElementsByClassName("sta2")[(value - 0 + 1)].appendChild(temp.option);
                }
            }
            if (guide.m == 2) guide.cre(temp.select,2);
            else guide.cre(temp.select,0);
        }
    } /*document.getElementsByClassName('selectline2')[0].scrollTop = document.getElementsByClassName('selectline2')[0].scrollHeight;
    if (sort == void 0 && typeof hosei !== "undefined" && hosei.tf) hosei.f.dom.cre();*/
} function calc2 (m,k114_tf,k114_tf2) {
    if (ptype == 9) {
        temp.res2 = 0;
        grouptype.member.a = document.getElementById("member_a").value - 0;
        grouptype.member.b = document.getElementById("member_b").value - 0;
        if (grouptype.member.a + grouptype.member.b < 8) {
            ptype = 0;
            temp.res2 = calc() * grouptype.member.a;
            ptype = 1;
            temp.res2 += calc() * grouptype.member.b;
            info.add(0,"団体乗車券としての要件を満たしていません。無割引で計算します。");
        } else {
            grouptype.time = 1;
            if (document.getElementsByName("timetype1")[1].checked) grouptype.time = 2;
            temp.muchin = {a:0,b:0,g:Math.round((grouptype.member.a + grouptype.member.b) / 50)};
            if (grouptype.member.a + grouptype.member.b < 31) temp.muchin.g = 0;
            temp.muchin.a = temp.muchin.g;
            if (temp.muchin.g <= grouptype.member.a) {
                temp.muchin.g = 0;
            } else {
                temp.muchin.g -= temp.muchin.a;
                temp.muchin.b = temp.muchin.g;
                temp.muchin.g = 0;
            } temp.waribiki = 0.1;
            if (grouptype.time == 2) temp.waribiki = 0.15; 
            ptype = 0;
            temp.res2 = Math.floor(calc() * (1 - temp.waribiki) / 10) * 10 * (grouptype.member.a - temp.muchin.a);
            ptype = 1;
            temp.res2 += Math.floor(calc() * (1 - temp.waribiki) / 10) * 10 * (grouptype.member.b - temp.muchin.b);
        } temp.res = temp.res2;
        if (grouptype.member.a < 0 || grouptype.member.b < 0) info.add(0,"負の人員数が入力されています。");
        else if (grouptype.member.a == 0 && grouptype.member.b == 0) info.add(0,"入力された人員数が0人です。");
        ptype = 9;
    } else calc(m);
    if (!temp.hatsueki && data2.at(-1).sta.at(-1)[0].toString().length == 6 && temp.sf[0][0] > 90 && ((temp.c.city[2][0][0] != void 0 && temp.c.kiro[0][0] + temp.c.kiro[0][2] > 100 && temp.c.kiro[0][0] + temp.c.kiro[0][2] < 140 && (20 <= temp.c.city[2][1][0][0] + temp.c.city[2][1][0][1] - temp.c.city[2][0][1] || (20 > temp.c.city[2][1][0][0] + temp.c.city[2][1][0][1] - temp.c.city[2][0][1] && temp.c.kiro[3][0] > 0 && temp.c.kiro[2][0] > 0 && temp.c.kiro[0][0] + temp.c.kiro[0][1] < 120))) || (temp.c.city[0][0][0] != void 0 && 5 <= temp.c.city[0][1][0][0] + temp.c.city[0][1][0][1] - temp.c.city[0][0][1] && temp.c.kiro[0][0] + temp.c.kiro[0][2] > 200 && temp.c.kiro[0][0] + temp.c.kiro[0][2] < 240))) {
        if (k114_tf) return false;
        console.log("114条適用の可能性あり");
        if (k114.ok && k114.ok2 && (/2|3|4|5|6|8|11/.test((temp.c.city[0][0][0] ?? 3).toString()))) { //k114_ok2がtrueの場合のみ判定
            info.add(0,"規程114条適用の可能あり/マルス非対応のため適用不可");
        } else if (k114.ok) {
            k114.r = temp.res;
            k114.t.kana = analy.cre();
            k114.t.d = JSON.parse(JSON.stringify(data2));
            k114.t.d2 = JSON.parse(JSON.stringify(data2));
            k114.t.sf = JSON.parse(JSON.stringify(temp.sf));
            k114.t.kiro = JSON.parse(JSON.stringify(temp.c.kiro));
            k114.t.info = JSON.parse(JSON.stringify(info.v));
            k114.t.n = sta.kana[k114.t.d.at(-1).line].sta.findIndex((e) => e[0] == k114.t.d.at(-1).sta.at(-1)[0]);
            k114.t.tf = false;
            k114.sta = "";
            if (k114.t.d.at(-1).sta[0][4] - k114.t.d.at(-1).sta[1][4] > 0) {
                for (let i = k114.t.n; i >= 0; i--) {
                    enter(data2.length, 1, 1, [[data2.at(-1).line], [data2.at(-1).sta[0][0]], [, i]]);
                    calc2(1, true);
                    if (temp.res < k114.r) {
                        k114.t.tf = true;
                        k114.sta = [data2.at(-1).sta.at(-1)[0],data2.at(-1).sta.at(-1)[1],temp.dup];
                        break;
                    } else if (temp.res > k114.r) break;
                } if (k114.t.tf);
                else if (temp.res == k114.r) {
                    k114.t.l2 = sta.kana[k114.t.d.at(-1).line].sta.at(-1)[3][0];
                    k114.t.tf2 = true;
                    if (k114.t.d.length > 1 && k114.t.d.at(-2).line == k114.t.l2) {
                        if (sta.kana[k114.t.d.at(-1).line].sta[0][3] == false) k114.t.tf2 = false;
                        else k114.t.l2 = sta.kana[k114.t.d.at(-1).line].sta[0][3][0];
                    } if (k114.t.tf2) { 
                        enter(data2.length, 0, 1, [[k114.t.l2]]);
                        k114.t.n2 = sta.kana[k114.t.l2].sta.findIndex((e) => e[0] == sta.kana[k114.t.d.at(-1).line].sta.at(-1)[0]);
                        for (let i = 0; i < sta.kana[k114.t.l2].sta.length; i++) {
                            if (k114.t.d.at(-1).sta.at(-1)[0] == sta.kana[k114.t.l2].sta[i][0]) continue;
                            enter(k114.t.d.length + 1, 1, 1, [[k114.t.l2], [data2.at(-1).sta.at(-1)[0]], [, i]]);//data2.at(-1)のところ、k114.t.dから修正したらうまくうごいたんね
                            calc2(1, true);
                            if (temp.res < k114.r) {
                                k114.t.tf = true;
                                k114.sta = [data2.at(-1).sta.at(-1)[0],data2.at(-1).sta.at(-1)[1],temp.dup];
                                break;
                            }
                        } enter(k114.t.d.length, 1, 1, [[k114.t.d.at(-1).line], [k114.t.d.at(-1).sta[0][0]], [k114.t.d.at(-1).sta.at(-1)[0], k114.t.n]]);
                    }
                }
            } else {
　　　　　　　　for (let i = k114.t.n; i < sta.kana[k114.t.d.at(-1).line].sta.length; i++) {
                    enter(k114.t.d.length, 1, 1, [[data2.at(-1).line], [data2.at(-1).sta[0][0]], [, i]]);
                    calc2(1, true);
                    if (temp.res < k114.r) {
                        k114.t.tf = true;
                        k114.sta = [data2.at(-1).sta.at(-1)[0],data2.at(-1).sta.at(-1)[1],temp.dup];
                        break;
                    } else if (temp.res > k114.r) break;
                } if (k114.t.tf);
                else if (temp.res == k114.r) {
                    k114.t.l2 = sta.kana[k114.t.d.at(-1).line].sta.at(-1)[3][0];
                    enter(data2.length, 0, 1, [[k114.t.l2]]);
                    k114.t.n2 = sta.kana[k114.t.l2].sta.findIndex((e) => e[0] == sta.kana[k114.t.d.at(-1).line].sta.at(-1)[0]);
                    for (let i = 0; i < sta.kana[k114.t.l2].sta.length; i++) {
                        if (k114.t.d.at(-1).sta.at(-1)[0] == sta.kana[k114.t.l2].sta[i][0]) continue;
                        //enter(k114.t.d.length + 1, 1, 0, [[k114.t.l2], [k114.t.d.at(-1).sta.at(-1)[0],], [, i]]);
                        enter(k114.t.d.length + 1, 1, 1, [[k114.t.l2], [sta.kana[k114.t.d.at(-1).line].sta.at(-1)[0], k114.t.n2], [sta.kana[k114.t.l2].sta[i][0], i]])
                        calc2(1, true);
                        if (temp.res < k114.r) {
                            k114.t.tf = true;
                            k114.sta = [data2.at(-1).sta.at(-1)[0],data2.at(-1).sta.at(-1)[1],temp.dup];
                            break;
                        }
                    } enter(k114.t.d.length, 1, 1, [[k114.t.d.at(-1).line], [k114.t.d.at(-1).sta[0][0]], [k114.t.d.at(-1).sta.at(-1)[0], k114.t.n]]);
                }
            }
            [temp.sf, temp.c.kiro, data2, info.v] = [JSON.parse(JSON.stringify(k114.t.sf)), JSON.parse(JSON.stringify(k114.t.kiro)), JSON.parse(JSON.stringify(k114.t.d2)), JSON.parse(JSON.stringify(k114.t.info))];
            if (k114.t.tf == true) {
                info.add(0, `規程114条適用(比較:${k114.sta[1]}/△${k114.sta[0]})`);
                if (k114.sta[2]) info.add(0,"ただし比較先重複注意");
            } else temp.res = k114.r;
            //enter(data2.length,1,0,[[data2.at(-1).line],[data2.at(-1).sta[0][0]],[data2.at(-1).sta.at(-1)[0],]]);
            //保津峡→和歌山　サンイ-トウカ-オサヒ2-カタマ-オオサ1-カンサ-サクラ-ワカヤ
            analy.f(k114.t.d2[0].sta[0][0], k114.t.d2.at(-1).sta.at(-1)[0], k114.t.kana, 0);
        } else info.add(0, "規程114条適用の可能性あり");
    } else if (!k114_tf2 && !temp.chakueki && data2[0].sta[0][0].toString().length == 6 && temp.sf[1][0] > 90 && temp.sf[0][0] > 90 && (((temp.c.city[3][0][0] != void 0 && temp.c.kiro[0][0] + temp.c.kiro[0][2] > 100 && temp.c.kiro[0][0] + temp.c.kiro[0][2] < 140 && (20 <= temp.c.kiro[0][0] + temp.c.kiro[0][1] - (temp.c.city[3][1][0][0] + temp.c.city[3][1][0][1] + temp.c.city[3][0][1]) || 20 > temp.c.kiro[0][0] + temp.c.kiro[0][1] - (temp.c.city[3][1][0][0] + temp.c.city[3][1][0][1] + temp.c.city[3][0][1])) && temp.c.kiro[2][0] > 0 && temp.c.kiro[0][0] + temp.c.kiro[0][1] < 120)) || (temp.c.city[1][0][0] != void 0 && 5 <= temp.c.kiro[0][0] + temp.c.kiro[0][1] - (temp.c.city[1][1][0][0] + temp.c.city[1][1][0][1] + temp.c.city[1][0][1]) && temp.c.kiro[0][0] + temp.c.kiro[0][2] > 200 && temp.c.kiro[0][0] + temp.c.kiro[0][2] < 240))) {
        if (k114.ok && k114.ok2 && (/2|3|4|5|6|8|11/.test((temp.c.city[1][0][0] ?? 3).toString()))) {
            info.add(0,"規程114条適用の可能あり/マルス非対応のため適用不可");
        } else if (!k114.ok) {
            info.add(0,"規程114条適用の可能性あり");
            return false;
        } else {
            k114.r = temp.res;
            k114.t2.kana = edit.f.kana.cre();
            k114.t2.d = JSON.parse(JSON.stringify(data2));
            k114.t2.d2 = JSON.parse(JSON.stringify(data2));
            k114.t2.sf = JSON.parse(JSON.stringify(temp.sf));
            k114.t2.kiro = JSON.parse(JSON.stringify(temp.c.kiro));
            k114.t2.info = JSON.parse(JSON.stringify(info.v));
            k114.t2.n = sta.kana[k114.t2.d.at(-1).line].sta.findIndex((e) => e[0] == k114.t2.d.at(-1).sta.at(-1)[0]);
            k114.t2.tf = false;
            analy.f(data2.at(-1).sta.at(-1)[0],data2[0].sta[0][0],JSON.parse(JSON.stringify(k114.t2.kana)).slice(1,-1).reverse().join("-"),1,false,false);
            calc2(1,false,true);
            analy.f(k114.t2.d2[0].sta[0][0], k114.t2.d2.at(-1).sta.at(-1)[0], k114.t2.kana.slice(1,-1).join("-"), 0,false,false);
            k114.t2.tf = true;
            [temp.sf, temp.c.kiro, data2, info.v] = [JSON.parse(JSON.stringify(k114.t2.sf)), JSON.parse(JSON.stringify(k114.t2.kiro)), JSON.parse(JSON.stringify(k114.t2.d2)), JSON.parse(JSON.stringify(k114.t2.info))];
            if (k114.t.tf) {
                info.add(0, `規程114条適用(比較:${k114.sta[1]}/△${k114.sta[0]})`);
                if (k114.sta[2]) info.add(0,"ただし比較先重複注意");
            } else temp.res = k114.r;
        }
    }
    if (m != 1 && k114.t2.tf) display(temp.res, temp.c.kiro, temp.sres[0]);
    return temp.res;
} 
let tokuc = [130124,231035,440101,440101,440114,530116,610116,610130,610145,800613,910106,910127];
        function dsts (fst,fin) {
            let dst9 = {lines:[],s1:0};
            for (let i = 0;i < data2.length;i++) {
                if (data2[i].line.typec() == 2) {
                    if (dst9.s1 == i);
                    else {
                        let dst8 = dst((fst == void 0 || dst9.s1 > 0) ? data2[dst9.s1].sta[0][0] : fst,data2[i - 1].sta.at(-1)[0]);
                        dst9.lines.push((fst == void 0 || dst9.s1 > 0) ? data2[dst9.s1].sta[0][0] : fst,...dst8.lines,data2[i - 1].sta.at(-1)[0]);
                    } if (i == 0) dst9.lines.push((fst == void 0) ? data2[0].sta[0][0] : fst);
                    dst9.lines.push(data2[i].line);
                    if (data2.length - 1 == i) dst9.lines.push((fin == void 0) ? data2[i].sta.at(-1)[0] : fin);
                    else dst9.s1 = i + 1;
                } else if (data2.length - 1 == i) {
                    let dst8 = dst((fst == void 0 || dst9.s1 > 0) ? data2[dst9.s1].sta[0][0] : fst,(fin == void 0) ? data2[i].sta.at(-1)[0] : fin);
                    dst9.lines.push((fst == void 0 || dst9.s1 > 0) ? data2[dst9.s1].sta[0][0] : fst,...dst8.lines,(fin == void 0) ? data2[i].sta.at(-1)[0] : fin);
                }
            } return dst9.lines;
        }
function calc4 (m) { //DOMからの発火用
    let jiki = [];
    if (sets.dst && data2.length > 0 && data2.at(-1).sta.length > 1) {
                calc2(m);
                if (temp.c.flag[5]) {
                    let dst9 = {lines:dsts()};
                    if (dst9.lines.length > 0) {
                        temp.dst = JSON.stringify(data2);
                        analy.f2(dst9.lines,1);
                        calc2(m);
                        if (temp.sf[0][2] < 20) {
                            let dst2 = dsts(tokuc[temp.sf[0][2]],data2.at(-1).sta.at(-1)[0]);
                            analy.f2(dst2,1);
                            calc2(m);
                            if (temp.sf[0][2] > 30 || (temp.sf[0][2] == 2 && data2[0].sta[0][7][0] == 3)) {
                                let taneki2 = taneki[0];
                                taneki[0] = true;
                                analy.f2(dst9.lines,1);
                                calc2(m);
                                taneki[0] = taneki2;
                            }
                        } else if (temp.sf[1][2] < 20) {
                            let dst2 = dsts(data2[0].sta[0][0],tokuc[temp.sf[1][2]]);
                            analy.f2(dst2,1);
                            calc2();
                            if (temp.sf[1][2] > 30 || (temp.sf[1][2] == 2 && data2.at(-1).sta.at(-1)[7][0] == 3)) {
                                let taneki2 = taneki[1];
                                taneki[1] = true;
                                analy.f2(dst9.lines,1);
                                calc2(m);
                                taneki[1] = taneki2;
                            }
                        }
                        try {
                            jiki = j.f.cre();
                        } catch (e) {
                            console.error(e);
                        }
                        data2 = JSON.parse(temp.dst);
                        info.add(0,"近郊区間/最短経路自動補正");
                        if (m != 1)info.display();
                    }
                 }
            } else calc2(m);
    if (jiki.length == 0) {
        try {
            jiki = j.f.cre();
        } catch (e) {
            console.error(e);
            jiki = null;
        }
    }
    return {
        fst:[[temp.sf[0][0],temp.sf[0][1]],[data2[0].sta[0][0],data2[0].sta[0][1]]],
        fin:[[temp.sf[1][0],temp.sf[1][1]],[data2.at(-1).sta.at(-1)[0],data2.at(-1).sta.at(-1)[1]]],
        kiro:temp.c.kiro,
        skiro:temp.sres[0],
        akiro:customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] + temp.sres[0]),
        fare:temp.res,
        sfare:temp.sres[1],
        kana:analy.cre(),
        via:exp.keiyu(),
        info:[...new Array(info.v.length)].map((_,ir) => info.v[ir][1]),
        valid:f.valid(),
        ptype:[ptype,ptmap3[ptype]],
        dup:temp.dup,
        mag:jiki,
        time: new Date().toISOString()
    }
    /*hst.t.i1 = {fst:[data2[0].sta[0][0],data2[0].sta[0][1]],dst:[data2.at(-1).sta.at(-1)[0],data2.at(-1).sta.at(-1)[1]],code:analy.cre().join("-"),type:cretype(),res:temp.res,time:new Date().toLocaleString({ timeZone: 'Asia/Tokyo' })};
    if (hst.d.length > 0 && hst.t.i1.fst[0] == hst.d[0].fst[0] && hst.t.i1.dst[0] == hst.d[0].dst[0] && hst.t.i1.code == hst.d[0].code && hst.t.i1.type == hst.d[0].type && hst.t.i1.res == hst.d[0].res) console.log("前回と同じ経路及び設定で計算されているため保存処理非実施");
    else {
        hst.t.i1.ek = exp.keiyu(hst.t.i1.code.split("-")).join("•");
        hst.d.unshift(hst.t.i1);
        if (hst.d.length > 60) hst.d.length = 60; //最大50個に制限
        localStorage.setItem("hst", JSON.stringify(hst.d));
    }*/
} 
function calc (m) {
    [temp.i33,temp.hatsueki,temp.dup] = [[0,0],false,false];
    temp.cr = analy.cre().join('-');
    //if (m != 1) f.set(data2[0].sta[0][1],data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1][1],temp.cr);
    info.reset();
    temp.c = {
        rencomlim:[],//連絡運輸のJRのほうの制限
        kiro:[[0,0,0/*0番目は合計を入力*/],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],
        skiro:[],//[[私鉄営業キロ,運賃]]
        //幹線、地方交通線営業キロ、地方交通線換算/擬制キロ
        flag:[,true,true,true,true,true,false,true,true], //1:東京山手線内/2:70条区間/3:東京電車特定区間/4:大阪電車特定区間/5:近郊区間/6:東日本線BRTを含むか/7:70条の適用有無/8:名古屋近郊の鉄道バリアフリー料金加算有無
        city:[[[,0,0,0],[0,0,0],0],[[,0,0,0],[0,0,0],0],[[,0,0,0],[0,0,0],0],[[,0,0,0],[0,0,0],0]], //特定都区市内制度[行き[[特定都区市内番号,営業キロ,換算キロ,キロ,事務管理コード],[]],帰り[[特定都区市内番号,営業キロ,換算キロ],[]],東京で片方の行き,東京で片方の帰り]
        cityh:[0,0,0,0,0,0,0,0,0,0,0,0],
        k70:[],//[70条区間入口,出口,出入り回数,[京葉線八丁堀〜東京間通過かつ東京〜品川間新幹線乗車かつ品川〜代々木間山手線乗車]]
        k70h:0,
        k70p:[false],//[京葉線八丁堀〜東京間通過かつ東京〜品川間新幹線乗車かつ品川〜代々木間山手線乗車]
        k89:false,
        //sfcity22:-1,
        sh70:{ut:-1,ts:-1,keiyo:-1,sn:-1},
        sh69:{hinka:-1,kure:-1,osa:-1,oku:-1},
    };
    //temp.i = {kiro:{eigyo:0,calc:0},district:0};
    [data3,data4,temp.toukachange] = [[],[],false];
    for (let i = 0;i < data2.length;i++) {
        if (!data2[i].skanatf) {
            try {
                let i7 = "r";
                let i72 = "rc";
                if (sets.r == false || data2[i].line == "2200") i7 = "r99"; //気仙沼・大船渡線BRTの場合と、sets.rがfalseで連絡運輸判定をしない場合、連絡運輸はすべてOK扱いにしておく
                else if (data2[i].line == "2504"){
                    if (data2.length == 1);
                    else if (i == data2.length - 1) {
                        if (data2.length == 2 && /^5461225$|^5461246$/.test(data2[1].sta[0][0])) {
                            if (data2[1].sta.some(e => e[0] == 5461207)) i7 = "r98";
                        }
                    } else if (i > 0 && data2[i - 1].line == "2501") i7 = temp.c.i7;
                    else if (data2[i + 1].line == "2501") {
                        if (i == 0 && i + 1 == data2.length - 1) {
                            if (data2[i].sta.findIndex(e => e[0] == 5461209) != -1) i7 = "r98"; //IGRと青い森鉄道鉄道のみの連絡運輸において、陸奥市川以北のものは連絡運輸範囲外
                            else i7 = "r99";
                        } else if (i > 0 && i + 1 == data2.length - 1) {
                            if (data2[i].sta[0][0] == 5461208) i7 = "r2";
                            else if (data2[i].sta[0][0] == 5461246) i7 = "r3";
                            else i7 = "r98";
                        } else if (data2[i].sta[0][0] == 5461246) i7 = "r4";
                        else i7 = "r5";
                    } else {
                        if (i == 0) {
                            if (data2.length == 2 && /^5461225$|^5461246$/.test(data2[0].sta.at(-1)[0])) {
                                if (data2[0].sta.some(e => e[0] == 5461207)) i7 = "r98";
                            }
                        } else if (data2[i].sta[0][0] == 5461225) i7 = "r99";
                        else if ((data2[i].sta[0][0] == 5461208 && data2[i].sta.at(-1)[0] == 5461246) || (data2[i].sta[0][0] == 5461246 && data2[i].sta.at(-1)[0] == 5461208)) i7 = "r6";
                        else i7 = "r98";
                    } temp.c.i7 = i7;
                } else if (data2[i].line == "2501") {
                    if (data2.length == 1);
                    else if (i > 0 && data2[i - 1].line == "2504") i7 = temp.c.i7;
                    else if ((i > 0 && i == data2.length - 1) || (i == 0 && data2[i + 1].line != 2504)) {
                        if (data2[i].sta.findIndex(e => e[0] == 5451112) != -1) i7 = "r1";
                        else if (data2[i].sta.findIndex(e => e[0] == 5451109) != -1) i7 = "r0";
                        else i7 = "r";
                    } else if (data2[i + 1].line == "2504") {
                        if (i == 0) {
                            if (i == 0 && i + 1 == data2.length - 1) {
                                if (data2[i + 1].sta.findIndex(e => e[0] == 5461209) != -1) i7 = "r98"; //IGRと青い森鉄道鉄道のみの連絡運輸において、陸奥市川以北のものは連絡運輸範囲外
                                else i7 = "r99";
                            } else if (data2[i + 1].sta.at(-1)[0] == 5461208) i7 = "r2";
                            else if (data2[i + 1].sta.at(-1)[0] == 5461246 && data2[i].sta[0][0] == 5451101) i7 = "r3";
                            else i7 = "r98";
                        } else {
                            if (i + 1 == data2.length - 1) i7 = "r98";
                            else if (data2[i + 1].sta.at(-1)[0] == 5461246) i7 = "r4";
                            else i7 = "r5";
                        }
                    } else i7 = "r99";
                    temp.c.i7 = i7;
                } else if (data2[i].line == "6201") { //IRいしかわ鉄道
                    if (data2.length == 1);
                    else if (i > 0 && data2[i - 1].line == "6204") i7 = temp.c.i7;
                    else if (data2.length - 1 >= i + 1 && data2[i + 1].line == "6204") {
                        if (data2.length == 2) i7 = "r99";
                        else if (i == 0) i7 = "r";
                        else {
                            if (i + 1 == data2.length - 1) i7 = "r99"; //七尾線各駅発あいの風とやま鉄道各駅着は許可
                            else if (data2[i].sta[0][0] == 7821504) i7 = "r4";
                            else i7 = "r98";
                        }
                    } else {
                        if (i == 0) {
                            if (data2[i].sta.at(-1)[0] == 7821504) i7 = "r99"; //IR線内発津幡接続七尾線各駅は許可
                            else if (data2[i].sta.at(-1)[0] == 7821501) i7 = "r2"; //津幡着の場合
                        } else if (i == data2.length - 1) {
                            if (data2[i].sta[0][0] === 7821504) i7 = "r99"; //七尾線各駅津幡接続IR線内着は許可
                            else if (data2[i].sta[0][0] == 7821501) i7 = "r2"; //津幡発の場合
                        } else i7 = "r99"; //津幡・金沢間の通過連絡運輸は無条件で許可
                    } temp.c.i7 = i7; 
                    console.log(i7);
                } else if (data2[i].line == "6204") { //あいの風とやま鉄道
                    if (data2.length == 1);
                    else if (i > 0 && data2[i - 1].line == "6201") i7 = temp.c.i7;
                    else if (data2.length - 1 >= i + 1 && data2[i + 1].line == "6201") {
                        if (data2.length == 2) i7 = "r99";
                        else if (i == 0) i7 = "r";
                        else {
                            if (i + 1 == data2.length - 1) i7 = "r";
                            else i7 = "r4";
                        }
                    } else {
                        if (i == 0 || i == data2.length - 1) i7 = "r";
                        else i7 = "r3";
                    } temp.c.i7 = i7; 
                    console.log(i7);
                } else if (data2[i].line == "2581") { //会津野岩線の判定
                        if (data2.length == 1 || (data2.length == 2 && data2[Math.abs(i - 1)].line == "4559"));
                        else {
                            if (data2[i].sta.some(e => e[0] == 5821102)) {
                                if (data2.length == 3 && ((i > 0 && data2[i - 1].line == "4559") || (i + 1 < data2.length && data2[i + 1].line == "4559"))) {
                                    if ((i == 1 && data2[0].line == "タタミ") || (i == data2.length - 2 && data2.at(-1).line == "タタミ")) {
                                        if ((data2[2].line == "4559" && /6311101|6311102|6311109|6311128|6312140|6312147|6312152|6312154|6312357/.test(data2[2].sta.at(-1)[0].toString())) || (data2[0].line == "4559" && /6311101|6311102|6311109|6311128|6312140|6312147|6312152|6312154|6312357/.test(data2[0].sta[0][0].toString()))) i7 = "r3"; //4線連絡
                                        else {
                                            i7 = "r98";
                                            info.add(0,"4線連絡の東武線側発着駅は、浅草、とうきょうスカイツリー、北千住、春日部、栃木、新鹿沼、下今市、東武日光、鬼怒川温泉の各駅のみです。");
                                    }
                                    } else {
                                        i7 = "r98";//4線連絡で、只見線経由でないものは弾く
                                        info.add(0,"4線連絡は、只見線経由に限ります。");
                                    }
                                }
                                else i7 = "r2"; //野岩線発着の場合
                            } else i7 = "r"; //会津線発着の場合
                        }
                }
                else if (data2[i].line == "5510" && data2[i].sta.length == 2) i7 = "r2"; //アルピコ交通の連絡運輸のうち、波田発着となる場合は別の範囲データを参照して判定 
                else if (0 < i && i < data2.length - 1 && "tr" in sta.skana[data2[i].line] && sta.skana[data2[i].line].tr != void 0) {
                    i7 = "tr";
                    i72 = "trc";
                } if (data2.length == 1);
                else if (i7 == "r99");
                else if (i7 == "r98") {
                    temp.rok = false;
                    info.add(0,"連絡運輸区域外");
                } else if (i7 in sta.skana[data2[i].line]) { //data2.length == 1で社線単独券の場合を除外
                    let i9dal; //連絡運輸範囲判定用に書いた
                    let i93 = 2;
                    if (i == data2.length - 1 || i == 0) i93 = 1;
                    for (let i92 = 0;i92 < i93;i92++) {
                        if (i == data2.length - 1 || (i93 == 2 && i92 == 1)) i9dal = [0,data2[0].sta.length - 1,data2[i].sta[0][6],0];
                        else if (i == 0 || (i93 == 2 && i92 == 0)) i9dal = [data2.length - 1,0,data2[i].sta.at(-1)[6],data2.at(-1).sta.length - 1];
                        if (i9dal[2] == 5461201 || i9dal[2] == 5451122 || i9dal[2] == 7821505 || i9dal[2] == 7831601) continue;
                        else if (i9dal[2].toString().length == 7) continue; //社線同士の接続駅の場合、判定しない
                        else if (i9dal[2] in sta.skana[data2[i].line][i7]) {
                            temp.rok = false;
                            if ("allow" in sta.skana[data2[i].line][i7][i9dal[2]]) {
                                if (sta.skana[data2[i].line][i7][i9dal[2]].allow == 0) {
                                    temp.rok = false;
                                } else if (sta.skana[data2[i].line][i7][i9dal[2]].allow == 2) continue;
                            } if ("asta" in sta.skana[data2[i].line][i7][i9dal[2]] && (i == 0 || i == data2.length - 1)) {
                                if (sta.skana[data2[i].line][i7][i9dal[2]].asta.includes(data2[i].sta[i == 0 ? 0 : data2[i].sta.length - 1][0])) continue;
                            }
                            if ("line2" in sta.skana[data2[i].line][i7][i9dal[2]] && sta.skana[data2[i].line][i7][i9dal[2]].line2.includes(data2[i9dal[0]].line)) temp.rok = true;
                            if ("city" in sta.skana[data2[i].line][i7][i9dal[2]] && Array.isArray(data2[i9dal[0]].sta[i9dal[3]][7]) && sta.skana[data2[i].line][i7][i9dal[2]].city.includes(data2[i9dal[0]].sta[i9dal[3]][7][0])) temp.rok = true;
                            else {
                                if (i72 in sta.skana[data2[i].line][i7][i9dal[2]] == false) {
                                    sta.skana[data2[i].line][i7][i9dal[2]][i72] = [];
                                    let i9keys = [];
                                    if ("line" in sta.skana[data2[i].line][i7][i9dal[2]]) i9keys = Object.keys(sta.skana[data2[i].line][i7][i9dal[2]].line);
                                    for (let i9 = 0;i9 < i9keys.length;i9++) {
                                        for (let i10 = 0;i10 < sta.skana[data2[i].line][i7][i9dal[2]].line[i9keys[i9]].length;i10++) {
                                            let sline2 = [sta.kana[i9keys[i9]].sta.findIndex(e => e[0] == sta.skana[data2[i].line][i7][i9dal[2]].line[i9keys[i9]][i10][0]),sta.kana[i9keys[i9]].sta.findIndex(e => e[0] == sta.skana[data2[i].line][i7][i9dal[2]].line[i9keys[i9]][i10][1])];
                                            let sline3 = sta.kana[i9keys[i9]].sta.slice(sline2[0],sline2[1] + 1);
                                            sta.skana[data2[i].line][i7][i9dal[2]][i72].push([...Array(sline3.length)].map((_,ir) => sline3[ir][0]));
                                        }
                                    }
                                    if ("sta" in sta.skana[data2[i].line][i7][i9dal[2]]) sta.skana[data2[i].line][i7][i9dal[2]][i72].push(sta.skana[data2[i].line][i7][i9dal[2]].sta);
                                    if ("line2" in sta.skana[data2[i].line][i7][i9dal[2]]) {
                                        for (let i76 = 0;i76 < sta.skana[data2[i].line][i7][i9dal[2]].line2.length;i76++) {
                                            if (sta.skana[data2[i].line][i7][i9dal[2]].line2[i76].typec() == 0) {
                                                //console.log(sta.skana[data2[i].line][i7][i9dal[2]].line2[i76]);
                                                sta.skana[data2[i].line][i7][i9dal[2]][i72].push([...Array(sta.kana[sta.skana[data2[i].line][i7][i9dal[2]].line2[i76]].sta.length)].map((_,ir) => sta.kana[sta.skana[data2[i].line][i7][i9dal[2]].line2[i76]].sta[ir][0]));
                                            }
                                        }
                                    }
                                    sta.skana[data2[i].line][i7][i9dal[2]][i72] = sta.skana[data2[i].line][i7][i9dal[2]][i72].flat();
                                } if (sta.skana[data2[i].line][i7][i9dal[2]][i72].includes(data2[i9dal[0]].sta[i9dal[3]][0])) temp.rok = true;
                                if ("com2" in sta.skana[data2[i].line][i7][i9dal[2]]) {
                                    if (data2[i9dal[0]].line.types() == 3) {
                                        let i91 = "";
                                        if (data2[i9dal[0]].sta[i9dal[3]][0].toString() in sta.kyodo) i91 = sta.kyodo[data2[i9dal[0]].sta[i9dal[3]][0].toString()];
                                        else if (data2[i9dal[0]].sta[i9dal[3]][6] == void 0) {
                                            if (i9dal[3] == 0) i91 = [data2[i9dal[0]].sta[1][6].toString().at(-2)];
                                            else i91 = [data2[i9dal[0]].sta.at(-2)[6].toString().at(-2)];
                                        } else i91 = [data2[i9dal[0]].sta[i9dal[3]][6].toString().at(-2)];
                                        for (let i8 = 0;i8 < sta.skana[data2[i].line][i7][i9dal[2]].com2.length;i8++) {
                                            for (let i75 = 0;i75 < i91.length;i75++) {
                                                if (sta.skana[data2[i].line][i7][i9dal[2]].com2[i8] == i91[i75]) {
                                                    temp.rok = true;
                                                    break;
                                                }
                                            }
                                        }
                                    }
                                }
                            } if ((temp.rok || (temp.rok == false && sta.skana[data2[i].line][i7][i9dal[2]][i72].length == 0)) && "com" in sta.skana[data2[i].line][i7][i9dal[2]]) {
                                temp.c.rencomlim.push(sta.skana[data2[i].line][i7][i9dal[2]].com); //連絡運輸JR会社制限
                                temp.c.rencomlim = temp.c.rencomlim.flat();
                            } if (temp.rok == false && "onco" in sta.skana[data2[i].line][i7][i9dal[2]] && sta.skana[data2[i].line][i7][i9dal[2]].onco == true) temp.rok = true; //会社のみ設定の場合とりあえず満たしている扱いにする
                            if (!temp.rok) {
                                console.log("連絡運輸範囲外");
                                info.add(0,"連絡運輸区域外です。");
                                temp.dup = true;
                            } else console.log("連絡運輸範囲内");
                            //console.log(i9dal);
                        }
                    }
                } else info.add(0,"連絡範囲未収容");
            } catch (e) {
                console.log("連絡運輸範囲判定部分でエラー");
                console.error(e);
            }
            if (/2200|2218/.test(data2[i].line)) {
                temp.i9 = Math.abs(data2[i].sta[data2[i].sta.length - 1][4] - data2[i].sta[0][4]); 
                temp.i10 = f.fare.kansen.honshu(temp.i9,2,2);
                temp.c.skiro.push([temp.i9,temp.i10,data2[i].line]);
                temp.c.flag[6] = true;
            } else if (data2[i].line == "2581") { //会津野岩線用の運賃計算コード
                temp.c.ay = {a:0,y:0,fst:1,fin:1,oz:sta.skana["2581"].sta.findIndex(e => e[0] == 5881116),fst2:sta.skana["2581"].sta.findIndex(e => e[0] == data2[i].sta[0][0]),fin2:sta.skana["2581"].sta.findIndex(e => e[0] == data2[i].sta.at(-1)[0])};
                if (temp.c.ay.fst2 < temp.c.ay.oz) temp.c.ay.fst = 0;
                else if (temp.c.ay.fst2 > temp.c.ay.oz) temp.c.ay.fst = 2;
                if (temp.c.ay.fin2 < temp.c.ay.oz) temp.c.ay.fin = 0;
                else if (temp.c.ay.fin2 > temp.c.ay.oz) temp.c.ay.fin = 2;
                if (temp.c.ay.fst == 0 && temp.c.ay.fin == 2) {
                    temp.c.ay.oz2 = data2[i].sta.find(e => e[0] == 5881116)[4];
                    temp.c.ay.a = temp.c.ay.oz2 - data2[i].sta[0][4];
                    temp.c.ay.y = data2[i].sta.at(-1)[4] - temp.c.ay.oz2;
                } else if (temp.c.ay.fst == 2 && temp.c.ay.fin == 0) {
                    temp.c.ay.oz2 = data2[i].sta.find(e => e[0] == 5881116)[4];
                    temp.c.ay.y = temp.c.ay.oz2 - data2[i].sta[0][4];
                    temp.c.ay.a = data2[i].sta.at(-1)[4] - temp.c.ay.oz2;
                } else if (temp.c.ay.fst == 0 || temp.c.ay.fin == 0) temp.c.ay.a = data2[i].sta[0][4] - data2[i].sta.at(-1)[4];
                else if (temp.c.ay.fst == 2 || temp.c.ay.fin == 2) temp.c.ay.y = data2[i].sta[0][4] - data2[i].sta.at(-1)[4];
                temp.c.ay.a = Math.abs(customround(temp.c.ay.a));
                temp.c.ay.y = Math.abs(customround(temp.c.ay.y));
                temp.c.ay.as = Math.ceil(temp.c.ay.a);
                temp.c.ay.ys = Math.ceil(temp.c.ay.y)
                if (temp.c.ay.a > 0) temp.c.skiro.push([temp.c.ay.a,data.s["2579"].find(e => e[0] <= temp.c.ay.as && temp.c.ay.as <= e[1])[2],"2579"]);
                if (temp.c.ay.y > 0) temp.c.skiro.push([temp.c.ay.y,data.s["2581"].find(e => e[0] <= temp.c.ay.ys && temp.c.ay.ys <= e[1])[2],"2581"]);
                console.log(JSON.parse(JSON.stringify(temp.c.skiro)))
            } else if (/6881|6883|6884/.test(data2[i].line)) { //丹鉄用の運賃計算コード
                if ((data2[i].sta[0][0] < 7711201 && data2[i].sta[data2[i].sta.length - 1][0] < 7711201) || (data2[i].sta[0][0] > 7711200 && data2[i].sta[data2[i].sta.length - 1][0] > 7711200)) {
                    temp.i9 = Math.abs(data2[i].sta[data2[i].sta.length - 1][4] - data2[i].sta[0][4]);
                } else if (data2[i].sta[0][0] < 7711201) {
                    if (data2[i].sta[data2[i].sta.length - 1][4] > 24.7) temp.i9 = Math.abs(data2[i].sta[data2[i].sta.length - 1][4] - 24.7 + data2[i].sta[0][4]);
                    else temp.i9 = Math.abs(24.7 - data2[i].sta[data2[i].sta.length - 1][4] + data2[i].sta[0][4]);
                } else if (data2[i].sta[data2[i].sta.length - 1][0] < 7711201) {
                    if (data2[i].sta[0][4] > 24.7) temp.i9 = Math.abs(data2[i].sta[0][4] - 24.7 + data2[i].sta[data2[i].sta.length - 1][4]);
                    else temp.i9 = Math.abs(24.7 - data2[i].sta[0][4] + data2[i].sta[data2[i].sta.length - 1][4]);
                } temp.i3 = 0;
                temp.c.skiro.push([temp.i9,0,"",data2[i].line]);
                temp.i9 = Math.ceil(customround(temp.i9));
                for (let i2 = 0;i2 < data.s[data2[i].fare].length;i2++) {
                    if (data.s[data2[i].fare][i2][0] <= temp.i9 && data.s[data2[i].fare][i2][1] >= temp.i9) {
                        temp.i3 = data.s[data2[i].fare][i2][2];
                        break;
                    }
                } temp.c.skiro[temp.c.skiro.length - 1][1] = temp.i3;
                temp.c.skiro[temp.c.skiro.length - 1][2] = data2[i].line;
            } else if (/4559|4560/.test(data2[i].line)) { //東武鉄道用運賃計算コード
                temp.c.tobu = {sta:{u:false,n:false,o:false},fin:{u:false,n:false,o:false}};
                if (data2[i].sta[0][0] == 6312153 || data2[i].sta[0][0] == 6312154) temp.c.tobu.sta.n = true;
                if (data2[i].sta.at(-1)[0] == 6312153 || data2[i].sta.at(-1)[0] == 6312154) temp.c.tobu.fin.n = true;
                if (6312242 <= data2[i].sta[0][0] && data2[i].sta[0][0] <= 6312260) temp.c.tobu.sta.u = true;
                if (6312242 <= data2[i].sta.at(-1)[0] && data2[i].sta.at(-1)[0] <= 6312260) temp.c.tobu.fin.u = true;
                if (6312401 <= data2[i].sta[0][0] && data2[i].sta[0][0] <= 6312499) temp.c.tobu.sta.o = true;
                if (6312401 <= data2[i].sta.at(-1)[0] && data2[i].sta.at(-1)[0] <= 6312499) temp.c.tobu.fin.o = true;

                if (temp.c.tobu.sta.o && temp.c.tobu.fin.u) temp.i9 = Math.abs(data2[i].sta[0][4] - 15.2) + 53.6 + data2[i].sta.at(-1)[4];
                else if (temp.c.tobu.sta.u && temp.c.tobu.fin.o) temp.i9 = Math.abs(data2[i].sta.at(-1)[4] - 15.2) + 53.6 + data2[i].sta[0][4];
                else if (temp.c.tobu.sta.o && temp.c.tobu.fin.n) temp.i9 = Math.abs(data2[i].sta[0][4] - 15.2) + 93.1 + data2[i].sta.at(-1)[4];
                else if (temp.c.tobu.sta.n && temp.c.tobu.fin.o) temp.i9 = Math.abs(data2[i].sta.at(-1)[4] - 15.2) + 93.1 + data2[i].sta[0][4];
                else if (temp.c.tobu.sta.o && !temp.c.tobu.fin.o) temp.i9 = Math.abs(data2[i].sta[0][4] - 15.2) + Math.abs(data2[i].sta.at(-1)[4] - 35.3);
                else if (!temp.c.tobu.sta.o && temp.c.tobu.fin.o) temp.i9 = Math.abs(data2[i].sta.at(-1)[4] - 15.2) + Math.abs(data2[i].sta[0][4]- 35.3);
                
                else if ((temp.c.tobu.sta.n && temp.c.tobu.fin.u) || (temp.c.tobu.sta.u && temp.c.tobu.fin.n)) temp.i9 = Math.abs(data2[i].sta[data2[i].sta.length - 1][4] + data2[i].sta[0][4] + 39.5); //39.5は新栃木・下今市間の営業キロ
                else if (temp.c.tobu.sta.n && temp.c.tobu.fin.n == false) temp.i9 = Math.abs(data2[i].sta[data2[i].sta.length - 1][4] - 128.4 - data2[i].sta[0][4]);
                else if (temp.c.tobu.sta.n == false && temp.c.tobu.fin.n) temp.i9 = Math.abs(data2[i].sta[data2[i].sta.length - 1][4] - data2[i].sta[0][4] + 128.4);
                else if (temp.c.tobu.sta.u && temp.c.tobu.fin.u == false) temp.i9 = Math.abs(data2[i].sta[data2[i].sta.length - 1][4] - 88.9) + data2[i].sta[0][4];
                else if (temp.c.tobu.sta.u == false && temp.c.tobu.fin.u) temp.i9 = data2[i].sta[data2[i].sta.length - 1][4] + Math.abs(data2[i].sta[0][4] - 88.9);
                else temp.i9 = Math.abs(data2[i].sta[data2[i].sta.length - 1][4] - data2[i].sta[0][4]);
                
                if (data2[i].sta[0][0] == 9311514 || data2[i].sta.at(-1)[0] == 9311514) temp.i9 += 1.0; //大師前駅は西新井駅の営業キロで登録されているため、西新井・大師前間の営業キロを加算

                if (6311404 <= data2[i].sta[0][0] && data2[i].sta[0][0] <= 6311407) temp.c.tobu.sta.k = true;
                if (6311404 <= data2[i].sta.at(-1)[0] && data2[i].sta.at(-1)[0] <= 6311407) temp.c.tobu.fin.k = true;

                if (temp.c.tobu.sta.k == temp.c.tobu.fin.k);
                else if (temp.c.tobu.sta.k && /^6311101$|^6311102$|^6311103$/.test(data2[i].sta.at(-1)[0])) temp.i9 = 2.4 - data2[i].sta.at(-1)[4] + data2[i].sta[0][4];
                else if (temp.c.tobu.sta.k) temp.i9 = Math.abs(temp.i9 + data2[i].sta[0][4] - 2.4 + data2[i].sta[0][4]);
                else if (temp.c.tobu.fin.k && /^6311101$|^6311102$|^6311103$/.test(data2[i].sta[0][0])) temp.i9 = 2.4 - data2[i].sta[0][4] + data2[i].sta.at(-1)[4];
                else if (temp.c.tobu.fin.k) temp.i9 = Math.abs(temp.i9 + data2[i].sta.at(-1)[4] - 2.4 + data2[i].sta.at(-1)[4]);
                temp.c.skiro.push([temp.i9,0,"",data2[i].line]);
                temp.i9 = Math.ceil(customround(temp.i9));
                for (let i2 = 0;i2 < data.s[data2[i].fare].length;i2++) {
                    if (data.s[data2[i].fare][i2][0] <= temp.i9 && data.s[data2[i].fare][i2][1] >= temp.i9) {
                        temp.i3 = data.s[data2[i].fare][i2][2];
                        break;
                    }
                } temp.c.skiro[temp.c.skiro.length - 1][1] = temp.i3;
                temp.c.skiro[temp.c.skiro.length - 1][2] = data2[i].line;
                if (i > 0 && i < data2.length - 1) {
                    info.add(0,"東武鉄道に通過連絡運輸の設定はないため発売不可");
                    temp.dup = true;
                } else if (((i == 1 && /^6311109$|^6312133$/.test(data2[1].sta[0][0])) || (i == 0 && /^6311109$|6312133$/.test(data2[0].sta.at(-1)[0]) && data2.length > 1)) && data2[i].sta.some(e => e[0] == 6312131 || e[0] == 6312134 || e[0] == 6311107 || e[0] == 6312401) && data2.length > 1) {
                    if ((i == 0 && data2[1].line == "2581") || (i == data2.length - 1 && data2.at(-2).line == "2581"));
                    else {
                        info.add(0,"東武鉄道方の連絡運輸範囲外");
                        temp.dup = true;
                    }
                } else if (((i == 1 && /^6312401$|6312440$|^6312449$|^6311407$/.test(data2[1].sta[0][0])) || (i == 0 && /^6312401$|6312440$|^6312449$|^6311407$/.test(data2[0].sta.at(-1)[0]) && data2.length > 1)) && temp.i9 > 4) {
                    info.add(0,"東武鉄道方の連絡運輸範囲外");
                    temp.dup = true;
                }
                else if (data2.length > 1 && ((i > 0 && data2[0].sta[0][0] == 441104) || (i == data2.length - 1 && data2.at(-1).sta.at(-1)[0] == 441104))) {
                    info.add(0,"綾瀬発着は連絡運輸範囲外");
                    temp.dup = true;
                }
            } else if (data2[i].line == "5566" || data2[i].line == "5570") { //しなの鉄道
                if (i > 0 && i < data2.length - 1 && data2[i].line == "5570" && ((data2[i].sta[0][0] == 6872107 && data2[i].sta.at(-1)[0] == 6872115) || (data2[i].sta[0][0] == 6872115 && data2[i].sta.at(-1)[0] == 6872107))) {
                    temp.dup = true;
                    info.add(0,"豊野-妙高高原間に通過連絡運輸の設定はありません。");
                } else if ((i == 0 && data2.length > 2 && data2[i].line == "5570" && data2[i + 1].line == "5572" && data2[i + 2].line == "シンエ") || (i == data2.length - 1 && data2.length > 2 && data2[i].line == "5570" && data2[i - 1].line == "5572" && data2[i - 2].line == "シンエ")) {
                    temp.dup = true;
                    info.add(0,"妙高高原-直江津間の通過連絡運輸は、北しなの線長野-妙高高原間も通過する場合に限ります。");
                }
                if (i + 2 < data2.length && (data2[i + 2].line == "5566" || data2[i + 2].line == "5570")) continue;
                else if (i >= 2 && (data2[i - 2].line == "5566" || data2[i - 2].line == "5570")) {
                    temp.i91 = customround(Math.abs(data2[i].sta[0][4] - data2[i].sta.at(-1)[4]) + Math.abs(data2[i - 2].sta[0][4] - data2[i - 2].sta.at(-1)[4]));
                } else {
                    temp.i91 = customround(Math.abs(data2[i].sta[0][4] - data2[i].sta.at(-1)[4]));
                } temp.i9 = Math.ceil(customround(temp.i91));
                temp.i3 = 0;
                if (temp.i9 < 12) temp.i3 = data.s["5566"].find(e => e[0] <= temp.i9 && temp.i9 <= e[1])[2];
                else temp.i3 = Math.ceil(customround(((Math.ceil(customround(Math.ceil(customround(20.05 * temp.i9) / 10) * 10)) * 1.1) / 10))) * 10;
                temp.c.skiro.push([temp.i91,temp.i3,data2[i].line]);
            } else if (data2[i].line == "6540") { //近鉄天王寺接続、柏原接続
                        temp.c.kin = {
                            k:[/^76133(18|19)$/.test(data2[i].sta[0][0]),/^76133(18|19)$/.test(data2[i].sta.at(-1)[0])],
                            te:[/^76131(0[1-9]|1[0-5])$/.test(data2[i].sta[0][0]),/^76131(0[1-9]|1[0-5])$/.test(data2[i].sta.at(-1)[0])],
                            y:[/^76135(4[0-9]|5[0-4])$/.test(data2[i].sta[0][0]),/^76135(4[0-9]|5[0-4])$/.test(data2[i].sta.at(-1)[0])],
                            n:[/^76132(19|2[0-6])$/.test(data2[i].sta[0][0]),/^76132(19|2[0-6])$/.test(data2[i].sta.at(-1)[0])],
                            yk:0,yk2:0,yk3:0
                        };
                        if (temp.c.kin.k[0] && temp.c.kin.k[1]) temp.i91 = Math.abs(data2[i].sta[0][4] - data2[i].sta.at(-1)[4]);
                        else if ((temp.c.kin.y[0] || data2[i].sta[0][0] == 7611439) && (temp.c.kin.y[1] || data2[i].sta.at(-1)[0] == 7611439)) {
                            temp.i91 = customround(Math.abs(data2[i].sta[0][4] - data2[i].sta.at(-1)[4]));
                            temp.c.kin.yk2 = temp.i91;
                        }
                        else if ((temp.c.kin.k[0] && temp.c.kin.te[1]) || (temp.c.kin.k[1] && temp.c.kin.te[0])) temp.i91 = Math.abs(data2[i].sta[0][4] - 16.3) + Math.abs(16.3 - data2[i].sta.at(-1)[4]);
                        //else if (temp.c.kin.k[1] && temp.c.kin.te[0]) temp.i91 = Math.abs(data2[i].sta.at(-1)[4] - 16.3) + data2[i].sta[0][4];
                        else if ((temp.c.kin.y[0] && temp.c.kin.n[1]) || (temp.c.kin.y[1] && temp.c.kin.n[0])) {
                            temp.i91 = Math.abs(18.3 - data2[i].sta[0][4]) + Math.abs(18.3 - data2[i].sta.at(-1)[4]);
                            temp.c.kin.yk2 = (temp.c.kin.y[1]) ? Math.abs(39.7 - data2[i].sta.at(-1)[4]) : Math.abs(39.7 - data2[i].sta[0][4]);
                        } else if (temp.c.kin.y[0] || temp.c.kin.y[1]) {
                            temp.i91 = Math.abs(data2[i].sta[0][4] - data2[i].sta.at(-1)[4]);
                            temp.c.kin.yk2 = (temp.c.kin.y[1]) ? Math.abs(39.7 - data2[i].sta.at(-1)[4]) : Math.abs(39.7 - data2[i].sta[0][4]);
                        }
                        else temp.i91 = Math.abs(data2[i].sta[0][4] - data2[i].sta.at(-1)[4]);
                        temp.i9 = Math.ceil(customround(temp.i91));
                        if (temp.c.kin.yk2 > 0) {
                            temp.c.kin.yk3 = Math.ceil(customround(temp.c.kin.yk2));
                            temp.c.kin.yk = data.s["6545"].find(e => e[0] <= temp.c.kin.yk3 && temp.c.kin.yk3 <= e[1])[2];
                        }
                        temp.c.skiro.push([temp.i91,data.s["6540"].find(e => e[0] <= temp.i9 && temp.i9 <= e[1])[2] + temp.c.kin.yk,data2[i].line]);
                        if (data2.length > 1 && (i == 0 || i == data2.length - 1)) {
                            temp.c.kin.st = (i == 0) ? [data2[0].sta.at(-1)[0],data2[0].sta[0][0]] : [data2.at(-1).sta[0][0],data2.at(-1).sta.at(-1)[0]];
                            if (temp.c.kin.st[0] == 7613101) {
                                if (/^7613115$|^761331(8|9)$|^7611439$|^76135(4[0-9]|5[0-4])$/.test(temp.c.kin.st[1])) {
                                    info.add(0,"近鉄線天王寺接続/旅客運賃非設定駅");
                                    temp.dup = true;
                                }
                            } else if (temp.c.kin.st[0] == 7613318) {
                                if (/^761310[2-9]$|^7613225$|^7611439$|^76135(4[0-9]|5[0-4])$/.test(temp.c.kin.st[1])) {
                                    info.add(0,"近鉄線柏原接続/旅客運賃非設定駅");
                                    temp.dup = true;
                                }
                            } else if (temp.c.kin.st[0] == 7613545) {
                                if (!/^7611439$|^76135(4[0-9]|5[0-4])$/.test(temp.c.kin.st[1])) {
                                    info.add(0,"近鉄線吉野口接続/旅客運賃非設定駅");
                                }
                            }
                            if (/^761310[2-9]$|^7613225$/.test(temp.c.kin.st[1]) && !/^[278]$/.test(ptype)) info.add(0,`社線${(i == 0) ? "発" : "着"}駅別表に＊あり/注意`);
                        } else if (i > 0 && i < data2.length - 1) {
                            info.add(0,"近鉄線の通過連絡運輸は、松阪・鶴橋間のみの設定です。");
                            temp.dup = true;
                        }
                    } else if (data2[i].line == "6532") {
                        temp.c.kin = {
                            tb:[/^7614901$/.test(data2[i].sta[0][0]),/^7614901$/.test(data2[i].sta.at(-1)[0])],
                            tbk:0
                        };
                        if (data2.length > 1 && (i == 0 || i == data2.length - 1)) {
                            temp.c.kin.st = (i == 0) ? [data2[0].sta.at(-1)[0],data2[0].sta[0][0]] : [data2.at(-1).sta[0][0],data2.at(-1).sta.at(-1)[0]];
                            if (temp.c.kin.st[0] == 7614139) {
                                if (!/^76141(4[12]|3[123578])$|^7611158$/.test(temp.c.kin.st[1])) {
                                    info.add(0,"近鉄線津接続/旅客運賃非設定駅");
                                    temp.dup = true;
                                }
                            } if (/^76142(61|71)$/.test(temp.c.kin.st[1]) && !/^[278]$/.test(ptype)) info.add(0,`社線${(i == 0) ? "発" : "着"}駅別表に＊あり/注意`);
                        } else if (i > 0 && i < data2.length - 1) {
                            info.add(0,"近鉄線名古屋-津間に通過連絡運輸の設定はありません。");
                            temp.dup = true;
                        }
                        temp.i91 = Math.abs(data2[i].sta[0][4] - data2[i].sta.at(-1)[4]);
                        temp.i9 = Math.ceil(customround(temp.i91));
                        temp.c.skiro.push([temp.i91,data.s["6540"].find(e => e[0] <= temp.i9 && temp.i9 <= e[1])[2],data2[i].line]);
                        if ((temp.c.kin.tb[0] && data2[i].sta.at(-1)[0] != 7614271) || (data2[i].sta[0][0] != 7614271 && temp.c.kin.tb[1])) {
                            temp.c.kin.uyi = data2[i].sta.findIndex(e => e[0] == 7614271);
                            temp.c.kin.tb = Math.ceil(customround(Math.abs((temp.c.kin.tb[0]) ? (data2[i].sta[0][4] - data2[i].sta[temp.c.kin.uyi][4]) : (data2[i].sta.at(-1)[4] - data2[i].sta[temp.c.kin.uyi][4]))));
                            temp.c.skiro[temp.c.skiro.length - 1][1] += data.s["6532"].find(e => e[0] <= temp.c.kin.tb && temp.c.kin.tb <= e[1])[2];
                        }
                    } else if (data2[i].line == "9581") {
                        if (data2[i].sta[0][4] < 0 && data2[i].sta.at(-1)[4] >= 0) temp.i91 = customround(Math.abs(data2[i].sta[0][4]) + Math.abs(data2[i].sta.at(-1)[4] - 9.8));
                        else if (data2[i].sta[0][4] >= 0 && data2[i].sta.at(-1)[4] < 0) temp.i91 = customround(Math.abs(data2[i].sta.at(-1)[4]) + Math.abs(data2[i].sta[0][4] - 9.8));
                        else temp.i91 = customround(Math.abs(data2[i].sta[0][4] - data2[i].sta.at(-1)[4]));
                        temp.i9 = Math.ceil(temp.i91);
                        if (sta.skana[data2[i].line].toku.some(e => ((e[0] == data2[i].sta[0][0] && e[1] == data2[i].sta.at(-1)[0]) || (e[1] == data2[i].sta[0][0] && e[0] == data2[i].sta.at(-1)[0])))) {
                            info.add(0,"平成筑豊鉄道/特定運賃適用");
                            temp.c.skiro.push([temp.i91,data.s["9581"][data.s["9581"].findIndex(e => e[0] <= temp.i9 && temp.i9 <= e[1]) - 1][2],data2[i].line]);}
                        else if (i == data2.length - 1 && data2[0].line == "9581" && temp.c.skiro.length > 0 && ((/^854120[235]$/.test(data2[0].sta[0][0]) && data2[0].sta.at(-1)[0] == 8541204 && data2.at(-1).sta[0][0] == 8541109 && /^85413(0[1-9]|1[0-5])$/.test(data2.at(-1).sta.at(-1)[0])) || (/^854120[235]$/.test(data2.at(-1).sta.at(-1)[0]) && data2.at(-1).sta[0][0] == 8541204 && data2[0].sta.at(-1)[0] == 8541109 && /^85413(0[1-9]|1[0-5])$/.test(data2[0].sta[0][0])))) {
                            temp.i91 = customround(temp.i91 + temp.c.skiro[0][0]);
                            temp.i9 = Math.ceil(temp.i91);
                            temp.c.skiro.shift();
                            temp.c.skiro.push([temp.i91,data.s["9581"].find(e => e[0] <= temp.i9 && temp.i9 <= e[1])[2],data2[i].line]);
                            info.add(0,"平筑線同士を通算。社とJRで別々の乗車券となります。");
                        } else {
                            temp.c.skiro.push([temp.i91,data.s["9581"].find(e => e[0] <= temp.i9 && temp.i9 <= e[1])[2],data2[i].line]);
                        }
                        if (data2.length == 1);
                        else if (data2.length > 2 && i > 0 && data2.length - 1 > i) {
                            temp.dup = true;
                            info.add(0,"平成筑豊鉄道に通過連絡運輸の設定はありません。");
                        } else {
                            let setsu = [0,[]];
                            if (i == 0) setsu = [data2[i].sta.at(-1)[0],data2[i].sta[0]];
                            else setsu = [data2[i].sta[0][0],data2[i].sta.at(-1)];
                            if (setsu == 8541101);
                            else if (((setsu[0] == 8541301 || setsu[0] == 8541109) && setsu[1][4] < 0) || (setsu[0] == 8541204 && setsu[1][4] > 9.8)) {
                                temp.dup = true;
                                info.add(0,"社線側連絡運輸範囲外です。");
                            }
                        }
                } else {
                if (data2[i].line == "6208" && (data2[i].sta[0][0] == 7811721 || data2[i].sta.at(-1)[0] == 7811721) && i > 0 && i < data2.length - 1) {
                    //ハピラインふくい　敦賀・越前花堂/福井間の通過連絡運輸禁止
                    info.add(0,`${sta.skana[data2[i].line].name} ${data2[i].sta[0][1]}-${data2[i].sta.at(-1)[1]}間に通過連絡運輸は設定されていません。`);
                    temp.dup = true;
                } else if (/^6067$|^2590$|^4637$/.test(data2[i].line.toString()) && i > 0 && i < data2.length - 1) { //若江線＆山形鉄道フラワー長井線通過連絡運輸禁止
                    info.add(0,`${sta.skana[data2[i].line].name}に通過連絡運輸は設定されていないため発売不可`);
                    temp.dup = true;
                } else if (data2[i].line == "5572") { 
                    if (i > 0 && i < data2.length - 1) {
                        if ((data2[i].sta[0][0] == 5852211 && data2[i].sta.at(-1)[0] == 5852315) || (data2[i].sta.at(-1)[0] == 5852211 && data2[i].sta[0][0] == 5852315)) {
                            info.add(0,"上越妙高-糸魚川間に通過連絡運輸の設定はありません。");
                            temp.dup = true;
                        } else if (!sets.r); 
                        else if (i >= 3 && data2[i - 1].line == "シンエ" && data2[i - 2].line == "3711") {
                            if (i == 3 && data2[i - 3].line == "シヨエ" && data2[i - 3].sta.findIndex(e => e[0] == 301208) == -1 && data2[i - 3].sta.findIndex(e => e[0] == 301214) == -1);
                            else {
                                info.add(0,"連絡運輸区域外");
                                temp.dup = true;
                            }
                        } else if (i + 3 <= data2.length - 1 && data2[i + 1].line == "シンエ" && data2[i + 2].line == "3711") {
                            if (i == 0 && data2[i + 3].line == "シヨエ" && data2[i + 3].sta.findIndex(e => e[0] == 301208) == -1 && data2[i + 3].sta.findIndex(e => e[0] == 301214) == -1);
                            else {
                                info.add(0,"連絡運輸区域外");
                                temp.dup = true;
                            }
                        } else if (i > 0 && i + 2 <= data2.length - 1 && data2[i + 1].line == "5570") {
                            temp.c.flag[5] = false; //JRーえちトキー北しなのーJRの３線連絡では大都市近郊区間を外す
                            if (i + 1 == data2.length - 1 || sta.kana["シンエ"].sta.findIndex(e => e[0] == data2[0].sta[0][0]) == -1) {
                                info.add(0,"連絡運輸区域外");
                                temp.dup = true;
                            }
                        } else if (i > 0 && i + 1 <= data2.length - 1 && data2[i - 1].line == "5570") {
                            temp.c.flag[5] = false;
                            if (i == 1 || sta.kana["シンエ"].sta.findIndex(e => e[0] == data2.at(-1).sta.at(-1)[0]) == -1) {
                                info.add(0,"連絡運輸区域外");
                                temp.dup = true;
                            }
                        }
                    } else {
                        if ((i == 0 && data2[i].sta.at(-1)[0] == 5852211) || (i == data2.length - 1 && data2[i].sta[0][0] == 5852211)) {
                            if (data2[i].sta.findIndex(e => e[0] == 5852301) != -1) {
                                info.add(0,"えちトキ方連絡範囲外");
                                temp.dup = true;
                            }
                        }
                    }
                } else if (data2[i].line == "4617") {
                    if (i < data2.length - 1 && data2.length > 1) {
                        if (data2[i].sta.at(-1)[0] == 6321073) {
                            if (data2[i].sta[0][0] != 6321072) {
                                info.add(0,"綾瀬接続は北綾瀬発着のみ発売可");
                                temp.dup = true;
                            } if (data2[i + 1].sta.length > 1 && data2[i + 1].sta[1][0] == 441103) {
                                info.add(0,"綾瀬接続では北千住以西からは発売できません。");
                                temp.dup = true;
                            }
                        } else if (data2[i].sta.at(-1)[0] == 6321504) {
                            if (data2[i].sta[0][0] == 6321073 || data2[i].sta[0][0] == 6321072) info.add(0,"北千住接続は町屋以西発着のみ発売可");
                        }
                    } else if (i > 0) {
                        if (data2[i].sta[0][0] == 6321073) {
                            if (data2[i].sta.at(-1)[0] != 6321072) {
                                info.add(0,"綾瀬接続は北綾瀬発着のみ発売可");
                                temp.dup = true;
                            } if (data2[i - 1].sta.length > 1 && data2[i - 1].sta.at(-1)[0] == 441103) {
                                info.add(0,"綾瀬接続では北千住以西からは発売できません。");
                                temp.dup = true;
                            }
                        } else if (data2[i].sta[0][0] == 6321504) {
                            if (data2[i].sta.at(-1)[0] == 6321073 || data2[i].sta.at(-1)[0] == 6321072) {
                                info.add(0,"北千住接続は町屋以西発着のみ発売可");
                                temp.dup = true;
                            }
                        }
                    } if (data2.length > 1 && ((data2[i].sta[0][0] == 6321711 && data2[i].sta.at(-1)[0] == 6321073) || (data2[i].sta[0][0] == 6321073 && data2[i].sta.at(-1)[0] == 6321711))) {
                        temp.c.skiro.push([customround(Math.abs(data2[i].sta[0][4] - data2[i].sta[data2[i].sta.length - 1][4])),data.s["4608"][0][2],data2[i].line]);
                        continue;
                    } else if ((data2[i].sta[0][0] == 6321073 && data2[i].sta.at(-1)[0] == 6321504) || (data2[i].sta[0][0] == 6321504 && data2[i].sta.at(-1)[0] == 6321073)) { //北千住・綾瀬間の運賃
                        temp.c.skiro.push([2.6,data.main[0][3],data2[i].line]);
                        info.add(0,"千代田線北千住・綾瀬間特定運賃適用");
                        continue;
                    }
                } else if (data2[i].line == "9620" && data2.length > 1) { //肥薩おれんじ鉄道の連絡運輸判定補助
                    let i78 = false;
                    if (!sets.r) i78 = true;
                    else if (i == 0) {
                        if (data2[i].sta.at(-1)[0] == 8831101 && data2[i].sta.find(e => e[0] == 8831116) && data2[i].sta[0][0] != 8831127);
                        else if (data2[i].sta.at(-1)[0] == 8831127 && data2[i].sta.find(e => e[0] == 8831114) && data2[i].sta[0][0] != 8831101);
                        else i78 = true;
                    } else if (i == data2.length - 1) {
                        if (data2[i].sta[0][0] == 8831101 && data2[i].sta.find(e => e[0] == 8831116) && data2[i].sta.at(-1)[0] != 8831127);
                        else if (data2[i].sta[0][0] == 8831127 && data2[i].sta.find(e => e[0] == 8831114) && data2[i].sta.at(-1)[0] != 8831101);
                        else i78 = true;
                    } else i78 = true;
                    if (!i78) {
                        info.add(0,"連絡運輸範囲外");
                        temp.dup = true;
                    }
                } else if (data2[i].line == "6622") {
                    if (i > 0 && i < data2.length - 1) {
                        info.add(0,"井原鉄道に通過連絡運輸の設定はありません");
                        temp.dup = true;
                    } else if (data2.length == 1 && ((data2[0].sta[0][0] == 8121101 && data2[0].sta.at(-1)[0] == 8121102) || (data2[0].sta[0][0] == 8121102 && data2[0].sta.at(-1)[0] == 8121101))) {
                        temp.c.skiro.push([customround(Math.abs(data2[i].sta[0][4] - data2[i].sta[data2[i].sta.length - 1][4])),data.main[1][5],data2[i].line]); //総社・清音間は特定運賃
                        continue;
                    }
                } else if (data2[i].line == "5559") {
                    if (!sets.r);
                    else if (i == 0 && data2.at(-1).sta.at(-1)[0] == 530407) {
                        if (data2.at(-1).line != "タイタ") {
                            info.add(0,"愛環線高蔵寺接続の美濃太田発着は太多線経由のみ可です。");
                            temp.dup = true;
                        }
                    } else if (i == data2.length - 1 && data2[0].sta[0][0] == 530407) {
                        if (data2[0].line != "タイタ") {
                            info.add(0,"愛環線高蔵寺接続の美濃太田発着は太多線経由のみ可です。");
                            temp.dup = true;
                        }
                    }
                } else if (data2[i].line == "7553" && data2[i].sta.length == 2) {
                    temp.c.skiro.push([customround(Math.abs(data2[i].sta[0][4] - data2[i].sta[data2[i].sta.length - 1][4])),210,data2[i].line]);
                    continue;
                } else if (data2[i].line == "6542") {
                            if (data2[i].sta.at(-1)[0] == 7611104 &&　/^7611[235]/.test(data2[i].sta[0].toString())) {
                                temp.c.skiro.push([data2[i].sta[0][4],data2[i].sta[0][5],data2[i].line]);
                                continue;
                            } else if (data2[i].sta[0][0] == 7611104 && /^7611[235]/.test(data2[i].sta.at(-1)[0].toString())) { 
                                temp.c.skiro.push([data2[i].sta.at(-1)[4],data2[i].sta.at(-1)[5],data2[i].line]);
                                continue;
                            } else if ((/^7611[235]/.test(data2[i].sta[0][0].toString()) || /^7611[235]/.test(data2[i].sta.at(-1)[0].toString())) && (data2[i].sta[0][0] != 7611601 && data2[i].sta.at(-1)[0] != 7611601)) {
                                info.add(0,"社線旅客運賃非設定の区間です。0円として計算します。");
                                temp.dup = true;
                                continue;
                            } else if ((data2[i].sta[0][0] == 7611601 || data2[i].sta.at(-1)[0] == 7611601) && i > 0 && i < data2.length - 1) {
                                info.add(0,"近鉄線の通過連絡運輸は、松阪・鶴橋間のみの設定です。");
                                temp.dup = true;
                            } else if (/^761180[1-5]/.test(data2[i].sta[0][0].toString()) || /^761180[1-5]/.test(data2[i].sta.at(-1)[0].toString())) {
                                temp.i91 = Math.abs(customround(data2[i].sta.at(-1)[4] - data2[i].sta[0][4]));
                                temp.i9 = Math.ceil(temp.i91);
                                temp.c.skiro.push([temp.i91,data.s["6540"].find(e => e[0] <= temp.i9 && temp.i9 <= e[1])[2],data2[i].line]);
                                if (data2.length > 1 && (i == 0 || i == data2.length - 1)) info.add(0,`社線${(i == 0) ? "発" : "着"}駅別表に＊あり/注意`);
                                continue;
                            }
                            if (data2.length > 1 && (i == 0 || i == data2.length - 1)) {
                                temp.c.kin = {};
                                temp.c.kin.st = (i == 0) ? [data2[0].sta.at(-1)[0],data2[0].sta[0][0]] : [data2.at(-1).sta[0][0],data2.at(-1).sta.at(-1)[0]];
                                if (/^7611158$|^7614261$|^7614271$|^76116(08|16)$|^761180[2-5]$/.test(temp.c.kin.st[1]) && !/^[278]$/.test(ptype)) info.add(0,`社線${(i == 0) ? "発" : "着"}駅別表に＊あり/注意`);
                            }
                        } else if (data2[i].line == "9520") {
                    if (i > 0 && i < data2.length - 1) {
                        if (data2[i].sta[0][0] == 8581138 || data2[i].sta.at(-1)[0] == 8581138) {
                            info.add(0,"松浦鉄道の通過連絡運輸は、有田・佐世保間のみの設定です。");
                            temp.dup = true;
                        }
                    } else if (data2.length > 1) {
                        if ((i == 0 && data2[i].sta.at(-1)[0] == 8581101) || (i == data2.length - 1 && data2[i].sta[0][0] == 8581101)) {
                            if (data2[i].sta.some(e => e[0] == 8581109)) {
                                info.add(0,"松浦鉄道/有田接続の社線側連絡運輸範囲は、伊万里までの各駅です。");
                                temp.dup = true;
                            }
                        } else if (data2[i].sta.some(e => e[0] == 8581119)) {
                            info.add(0,"たびら平戸口を跨ぐ連絡乗車券は発売できません。");
                            temp.dup = true;
                        }
                    }
                } else if (data2[i].line == "9200") {
                    if (i > 0 && i < data2.length - 1) {
                        info.add(0,"日田彦山線ＢＲＴに、通過連絡運輸の設定はありません。");
                        temp.dup = true;
                    } else {
                        let isso = ((i > 0 && data2[i].sta[0][0] == 912913) || (i == 0 && data2[i].sta.at(-1)[0] == 912913)) ? true : false;
                        if (data2.some(e => ((e.line == "ナカサ") || (e.line == "ニツホ" && e.sta.some(e => (e[0] == 910510 || e[0] == 920572 || e[0] == 920573))) || (isso == false && ((/カコシ|キユシ/.test(e.line)) && e.sta.some(e => e[0] == 930121))) || e.line == "チクホ"))) {
                            info.add(0,"連絡運輸区域外を経由しています。");
                            temp.dup = true;
                        }
                        }
                } else if (data2[i].line == "4637" && data2.length > 1) {
                    if (i == 0) {
                        if (/^6411101$|^6411119$/.test(data2[i].sta.at(-1)[0]) && customround(Math.abs(data2[i].sta[0][4] - data2[i].sta[data2[i].sta.length - 1][4])) > 4) {
info.add(0,"社線方連絡運輸範囲外");
                temp.dup = true;
                            }
                    } else if (i == data2.length - 1) {
                        if (/^6411101$|^6411119$/.test(data2[i].sta[0][0]) && customround(Math.abs(data2[i].sta[0][4] - data2[i].sta[data2[i].sta.length - 1][4])) > 4) {
info.add(0,"社線方連絡運輸範囲外");
temp.dup = true;
                            }
                    }
                }
                if ("fare" in data2[i] && data2[i].fare != void 0) {
                    temp.i9 = customround(Math.abs(data2[i].sta[0][4] - data2[i].sta[data2[i].sta.length - 1][4]));
                    if (data2[i].line != "4777") temp.i9 = Math.ceil(temp.i9);
                    temp.i3 = 0;
                    for (let i2 = 0;i2 < data.s[data2[i].fare].length;i2++) {
                        if (data.s[data2[i].fare][i2][0] <= temp.i9 && data.s[data2[i].fare][i2][1] >= temp.i9) {
                            temp.i3 = data.s[data2[i].fare][i2][2];
                            break;
                        }
                    } if (temp.i3 == 0) info.add(0,`当該区間のキロ数の運賃が登録されていないため、<br>${sta.skana[data2[i].line].name}の運賃を0円として計算しています。`); 
                    temp.c.skiro.push([customround(Math.abs(data2[i].sta[0][4] - data2[i].sta[data2[i].sta.length - 1][4])),temp.i3,data2[i].line]);
                } else {
                    if (data2[i].sta[0][5] < 0 || data2[i].sta[data2[i].sta.length - 1][5] < 0 || (data2[i].sta[0][5] != 0 && data2[i].sta[data2[i].sta.length - 1][5] != 0)) {
                        temp.i3 = 0;
                        let fare2shkiro = customround(Math.abs(data2[i].sta[0][4] - data2[i].sta.at(-1)[4]));
                        if (data2[i].sta.length == 1);
                        else if (data2[i].line in sta.skana && "fare2" in sta.skana[data2[i].line]) {
                            console.log(data2[i].sta[0][0],data2[i].sta.at(-1)[0])
                            let i79 = sta.skana[data2[i].line].fare2.findIndex(e => ((e[0] == data2[i].sta[0][0] && e[1] == data2[i].sta.at(-1)[0]) || (e[1] == data2[i].sta[0][0] && e[0] == data2[i].sta.at(-1)[0])))
                            if (i79 != -1)  {
                                temp.i3 = sta.skana[data2[i].line].fare2[i79][2];
                                if (sta.skana[data2[i].line].fare2[i79].length > 3) fare2shkiro = sta.skana[data2[i].line].fare2[i79][3];
                            }
                        } if (temp.i3 == 0) {
                            info.add(0,"この社線間の運賃は登録されていません。社線発駅または着駅は、必ず接続駅にしてください。");
                            temp.dup = true; //重複駅エラーを出すことで、経路自動案内で表示させない
                        } temp.c.skiro.push([fare2shkiro,temp.i3,data2[i].line]);
                    } else if (/*i == 0 && */data2[i].sta[0][5] !== 0) temp.c.skiro.push([data2[i].sta[0][4],data2[i].sta[0][5],data2[i].line]);
                    else temp.c.skiro.push([data2[i].sta[data2[i].sta.length - 1][4],data2[i].sta[data2[i].sta.length - 1][5],data2[i].line]);
                }
            } if (i > 0 && data2.length > i + 1 && isNaN(data2[i].line) == false && isNaN(data2[i - 1].line) && isNaN(data2[i + 1].line)) {
                //旅客連絡運輸規則46条対応
                if (Array.isArray(data2[i - 1].sta.at(-1)[7])) {
                    //console.log("sihshsishshdinf");
                    if (temp.c.city[1][0][0] != void 0 && data2[i - 1].sta.at(-1)[7][0] == temp.c.city[1][0][0]) { 
                        temp.c.city[1][0] = [void 0, 0, 0, 0];
                        temp.c.cityh[data2[i - 1].sta.at(-1)[7][0]]++;
                    } else if (temp.c.city[0][0][0] == void 0 && temp.c.city[1][0][0] == void 0) {
                        temp.c.city[0][0] = [data2[i - 1].sta.at(-1)[7][0], data2[i - 1].sta.at(-1)[7][1], 0];
                        temp.c.city[0][1] = JSON.parse(JSON.stringify(temp.c.kiro));
                        temp.c.city[0][2] = data2[i - 1].sta.at(-1)[0];
                        temp.c.cityh[data2[i - 1].sta.at(-1)[7][0]]++;
                    }
                } else if (/*temp.c.city[0][0][0] != void 0 &&*/ Array.isArray(data2[i + 1].sta[0][7])) {
                    temp.c.city[1][0] = [data2[i + 1].sta[0][7][0],data2[i + 1].sta[0][7][1],0];
                    temp.c.city[1][1] = JSON.parse(JSON.stringify(temp.c.kiro));
                    temp.c.city[1][2] = data2[i + 1].sta[0][0];
                    temp.c.cityh[data2[i + 1].sta[0][7][0]]++;
                }
            }
            continue;
        }
        if (i == 0 && data2[i].sta.length == 1) continue; //1路線目が同一駅選択の場合、無視する。ちゃんと動くか要検証。
        temp.i3 = 0;
        if (temp.toukachange && (data2[i].line == "トウカ" || data2[i].line == "シンカ" || data2[i].line == "ホクリ"));
        else if (data2[i].sta3 == undefined) data2[i].sta3 = JSON.parse(JSON.stringify(data2[i].sta.concat()));
        else data2[i].sta = JSON.parse(JSON.stringify(data2[i].sta3));
        data3 = data3.concat(JSON.parse(JSON.stringify(data2[i].sta.slice(0,data2[i].sta.length - 1))));
        if (data2[i].sta2 != undefined) data4 = data4.concat(JSON.parse(JSON.stringify(data2[i].sta2.slice(0,data2[i].sta2.length - 1))));
        else data4 = data4.concat(JSON.parse(JSON.stringify(data2[i].sta.slice(0,data2[i].sta.length - 1))));

        let sh70 = false;
        if ("hosei" in data2[i]) {
            console.log(`${data2[i].line}に補正禁止が設定されています`);
            if (data2[i].line == "トウホ") {
                let i_oku = data2[i].sta.findIndex(e => e[0] == 441031);
                if (i_oku > 0 && i_oku < data2[i].sta.length - 1) {
                    temp.c.kiro[0][0] += 0.2;
                    temp.c.kiro[2][0] += 0.2;
                    info.add(0,"補正禁止指定により、強制的に尾久経由で計算、注意");
                    temp.c.sh69.oku = 0;
                }
            }
        } else if (data2[i].line == "トウホ4") {
            if ((data2[i].sta[0][1] == "大宮" && data2[i].sta[data2[i].sta.length - 1][1] == "赤羽") || (data2[i].sta[0][1] == "赤羽" && data2[i].sta[data2[i].sta.length - 1][1] == "大宮")){
                temp.i6 = false;
                toho:for (let i3 of data2) {
                    if (i3.line === "トウホ") {
                        for (let i4 of i3.sta) {
                            if (/451090|441014|441011/.test(i4[0])) {
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    }
                } if (!temp.i6) {
                    data2[i].sta = sta.kana["トウホ"].sta.slice(8,18);
                    if (data2[i].sta3[0][1] == "大宮") {
                        data2[i].sta = data2[i].sta.reverse();
                        for (let i5 = 1;i5 < data2[i].sta.length;i5++) data2[i].sta[i5 - 1][6] = data2[i].sta[i5][6];
                    } info.add(2,"埼京線","東北線");
                }
            }
        } else if (data2[i].line == "ヒンカ") {
            if ((data2[i].sta[0][1] == "品川" && data2[i].sta[data2[i].sta.length - 1][1] == "鶴見") || (data2[i].sta[0][1] == "鶴見" && data2[i].sta[data2[i].sta.length - 1][1] == "品川")){
                temp.i6 = false;
                toho:for (let i3 of data2) {
                    if (i3.line === "トウカ") {
                        for (let i4 of i3.sta) {
                            if (/^440107$|^440110$/.test(i4[0])) {
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    } else if (i3.line == "シンカ") { //新横浜以遠（東海道新幹線）品川（品鶴線）鶴見以遠という経路の品川・鶴見間は69条を適用せず品鶴線経由で計算するのが正当
                        if (i3.sta.some(v => v[0] == 440145) && i3.sta.some(v => v[0] == 440106)) {
                            temp.i6 = true;
                            break toho;
                        }
                    }
                } if (!temp.i6) {
                    data2[i].sta = sta.kana["トウカ"].sta.slice(6,12);
                    if (data2[i].sta3[0][1] == "鶴見") {
                        data2[i].sta = data2[i].sta.reverse();
                        for (let i5 = 1;i5 < data2[i].sta.length;i5++) data2[i].sta[i5 - 1][6] = data2[i].sta[i5][6];
                    } info.add(2,"品鶴線","東海道線");
                } else if (data2.length < 1);
                else if (i > 0 && data2[i - 1].line == "トウカ" && (i + 1  == data2.length || data2[i + 1].line != "シンカ")) temp.c.sh69.hinka = 0;
                else if (data2.length - 1 > i && data2[i + 1].line == "トウカ" && (i == 0 || data2[i - 1].line != "シンカ")) temp.c.sh69.hinka = 1;
            }
        } else if (data2[i].line == "ケイヨ") {
            if (data2[i].sta.at(-1)[1] == "東京" && i + 2 < data2.length) {
                if (data2[i + 1].line == "シンカ" && data2[i + 2].line == "ヤマテ1") temp.c.k70p[0] = true;
            } else if (data2[i].sta[0][1] == "東京" && i - 2 >= 0) {
                if (data2[i - 1].line == "シンカ" && data2[i - 2].line == "ヤマテ1") temp.c.k70p[0] = true;
            } if ((data2[i].sta[0][1] == "東京" && data2[i].sta[data2[i].sta.length - 1][1] == "蘇我") || (data2[i].sta[0][1] == "蘇我" && data2[i].sta[data2[i].sta.length - 1][1] == "東京")){
                temp.i6 = false;
                toho:for (let i3 of data2) {
                    if (i3.line === "ソウフ") {
                        for (let i4 of i3.sta) {
                            if (/441201|441202|431204|431210|431212|431217/.test(i4[0])) {
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    } else if (i3.line === "ソトホ") {
                        for (let i4 of i3.sta) {
                            if (/431401/.test(i4[0])) {
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    }
                } if (!temp.i6) {
                    data2[i].sta = JSON.parse(JSON.stringify(sta.kana["ソウフ"].sta.slice(0,21).concat(sta.kana["ソトホ"].sta.slice(1,3))));
                    data2[i].sta[data2[i].sta.length - 2][4] = data2[i].sta[20][4] + data2[i].sta[data2[i].sta.length - 2][4];
                    data2[i].sta[data2[i].sta.length - 1][4] = data2[i].sta[20][4] + data2[i].sta[data2[i].sta.length - 1][4];
                    if (data2[i].sta3[0][1] == "蘇我") {
                        data2[i].sta = data2[i].sta.reverse();
                        for (let i5 = 1;i5 < data2[i].sta.length;i5++) data2[i].sta[i5 - 1][6] = data2[i].sta[i5][6];
                        info.add(2,"京葉線","内房線・総武線");
                    } else info.add(2,"京葉線","総武線・内房線");
                } else if (i > 0 && data2[i - 1].line == "ソウフ") temp.c.sh70.keiyo = 0;
                else if (data2.length - 1 > i && data2[i + 1].line == "ソウフ") temp.c.sh70.keiyo = 1;
                /*else if (data2.length > 2 && (data2[0].line == "ソウフ" || data2[0].line == "ソウフ2")  && data2[0].sta[0][7]?.[0] == 2) temp.c.sh70.keiyo = 2;
                else if (data2.length > 2 && (data2.at(-1).line == "ソウフ" || data2.at(-1).line == "ソウフ2") && data2.at(-1).sta.at(-1)[7]?.[0] == 2) temp.c.sh70.keiyo = 3;*/
            }
        } else if (data2[i].line == "ホクリ") {
            if (i < data2.length - 1 && data2[i + 1].line == "トウカ" && "sta3" in data2[i + 1]) data2[i + 1].sta = JSON.parse(JSON.stringify(data2[i + 1].sta3));
            else if (i < data2.length - 1 && data2[i + 1].line == "シンカ" && "sta3" in data2[i + 1]) data2[i + 1].sta = JSON.parse(JSON.stringify(data2[i + 1].sta3));
            if ((data2[i].sta[0][0] == 610147 && /541409|541411|541413/.test(data2[i].sta[data2[i].sta.length - 1][0])) || (/541409|541411|541413/.test(data2[i].sta[0][0]) && data2[i].sta[data2[i].sta.length - 1][0] == 610147)) {
                [temp.i6, temp.i13, temp.i14] = [false, false, [0, 0]];
                toho: for (let i3 of data2) {
                    if (i3.line === "コセイ" && i3.sta.length > 1) {
                        temp.i6 = true;
                        break toho;
                    } else if (i3.line === "クサツ") {
                        for (let i4 of i3.sta) {
                            if (i4[0] == 610110) { //草津駅
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    } else if ((i3.line === "トウカ" || i3.line === "シンカ") && ((i3.sta[0][0] == 610147) || (i3.sta[i3.sta.length - 1][0] == 610147))) {
                        if (i3.sta.length < 2 || (i3.sta.find((element) => (element[0] == 530133 || element[0] == 530145)) != undefined)) {
                            temp.i6 = true;
                            break toho;
                        } else if (i3.sta.some((element) => (/610116|610115/.test(element)))) {
                            temp.i13 = true;
                            temp.i14[0] = i3.line;
                        }
                    }
                } if (temp.i6 == false && temp.i13 == true) {
                    temp.i6 = [[541409, "近江塩津", "カナオシ", false, 74.1, , 40, false,"おうみしおつ"], [541411, "新疋田", "カナヒタ", false, 81.9, , 40, false,"しんひきだ"], [541413, "敦賀", "カナツル", false, 88.6, , , false,"つるが"]];
                    data2[i].sta = JSON.parse(JSON.stringify(sta.kana["コセイ"].sta.slice(0, sta.kana["コセイ"].sta.length - 1).concat(temp.i6.slice(0, data2[i].sta3.length - 9))));
                    if (temp.i14[0] == "シンカ") {
                        for (let i5 = 0; i5 < data2[i].sta.length; i5++) data2[i].sta[i5][4] += 5.5;
                        data2[i].sta.unshift([610116, "京都", "オサキト", ["トウカ"], 0, , 340, [6, 0]]);
                    } if (data2[i].sta3[0][1] !== "米原") {
                        data2[i].sta = data2[i].sta.reverse();
                        for (let i5 = 1; i5 < data2[i].sta.length; i5++) data2[i].sta[i5 - 1][6] = data2[i].sta[i5][6];
                        if (temp.i14[0] == "シンカ") {
                            data2[i + 1].sta3 = JSON.parse(JSON.stringify(data2[i + 1].sta));
                            data2[i + 1].sta = JSON.parse(JSON.stringify(data2[i + 1].sta.slice(1, data2[i + 1].sta.length)));
                            if (data2[i + 1].sta.length == 1) {
                                data2[i + 1].sta.push(data2[i + 1].sta[0]);//京都着の場合
                                data2[i + 1].sta[0][6] = 332; //なんかここnullだとエラー吐くのでとりあえず入れとく
                                data2[i + 1].hkana = "";
                            } data2[i].hkana = "ホクリ,541409,コセイ,610115,トウカ";
                            temp.toukachange = true;
                        } else {
                            for (let i3 = 0; i3 < data2[i + 1].sta.length; i3++) {
                                if (data2[i + 1].sta[i3][0] == 610115) {
                                    data2[i + 1].sta3 = JSON.parse(JSON.stringify(data2[i + 1].sta));
                                    temp.toukachange = true;
                                    data2[i + 1].sta = JSON.parse(JSON.stringify(data2[i + 1].sta.slice(i3, data2[i + 1].sta.length)));
                                    if (data2[i + 1].sta.length == 1) {
                                        data2[i + 1].sta.push(data2[i + 1].sta[0]);//山科着の場合
                                        data2[i + 1].sta[0][6] = 342;
                                    }
                                    break;
                                }
                            } data2[i].hkana = "ホクリ,541409,コセイ";
                        }
                    } else {
                        if (temp.i14[0] == "シンカ") {
                            data2[i - 1].sta = JSON.parse(JSON.stringify(data2[i - 1].sta.slice(0, data2[i - 1].sta.length - 1)));
                            temp.c.kiro[3][0] -= 67.7; //米原-京都の距離
                            temp.c.kiro[0][0] -= 67.7;
                            if (data2[i - 1].sta.length == 1) data2[i - 1].hkana = "";
                            data2[i].hkana = "トウカ,610115,コセイ,541409,ホクリ";
                        } else {
                            for (let i3 = 0; i3 < data2[i - 1].sta.length; i3++) {
                                if (data2[i - 1].sta[i3][0] == 610115) {
                                    data2[i - 1].sta = JSON.parse(JSON.stringify(data2[i - 1].sta.slice(0, i3 + 1)));
                                    temp.c.kiro[4][0] -= 62.2;
                                    temp.c.kiro[0][0] -= 62.2;
                                    break;
                                }
                            } data2[i].hkana = "コセイ,541409,ホクリ";
                        }
                    } info.add(2, "北陸線", "湖西線");
                }
            }
        } else if (data2[i].line == "サンヨ") {
            if (data2[i].sta.some((v) => v[0] == 800622) && data2[i].sta.some((v) => v[0] == 800637)) {
                temp.i6 = false;
                toho:for (let i3 of data2) {
                    if (i3.line === "カント") {
                        for (let i4 of i3.sta) {
                            if (/801801|801810/.test(i4[0])) {
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    }
                } if (!temp.i6) {
                    temp.i6 = ['','',0,0];
                    for (let i3 = 0;i3 < data2[i].sta.length;i3++) {
                        if (/800622|800637/.test(data2[i].sta[i3][0])) {
                            if (temp.i6[3] == 0 && data2[i].sta[i3][0] == 800637) temp.i6[2] = 1;
                            temp.i6[temp.i6[3]] = i3;
                            temp.i6[3]++;
                        }
                    }
                    if (temp.i6[2] == 0) {
                        temp.i15 = [data2[i].sta.slice(0,temp.i6[0]),data2[i].sta.slice(temp.i6[0],temp.i6[1] + 1),data2[i].sta.slice(temp.i6[1] + 1,data2[i].sta.length)];
                        temp.i15[1] = JSON.parse(JSON.stringify(sta.kana["カント"].sta));
                        if (temp.i15[0].length > 0) {
                            for (let i3 = 0;i3 < temp.i15[0].length;i3++) temp.i15[0][i3][5] = temp.i15[0][i3][4];
                            for (let i3 = 0;i3 < temp.i15[1].length;i3++) {
                                temp.i15[1][i3][4] = temp.i15[1][i3][4] + 346.1;
                                temp.i15[1][i3][5] = temp.i15[1][i3][5] + 346.1;
                            }
                        } else {
                            for (let i3 = 0;i3 < temp.i15[1].length;i3++) {
                                temp.i15[1][i3][4] = temp.i15[1][i3][4] + 346.1;
                                temp.i15[1][i3][5] = temp.i15[1][i3][5] + 346.1;
                            }
                        } for (let i3 = 0;i3 < temp.i15[2].length;i3++) {
                            temp.i15[2][i3][4] = temp.i15[2][i3][4] - 21.7;
                            temp.i15[2][i3][5] = temp.i15[2][i3][4] + 4.4;
                        }
                        data2[i].sta = temp.i15.reduce( (newArr,elem) => {return  newArr.concat(elem)}, [] );
                        console.log("岩徳線経由に補正");
                    } else {
                        temp.i15 = [data2[i].sta.slice(0,temp.i6[0]),data2[i].sta.slice(temp.i6[0],temp.i6[1]),data2[i].sta.slice(temp.i6[1],data2[i].sta.length)];
                        temp.i15[1] = JSON.parse(JSON.stringify(sta.kana["カント"].sta)).slice(1,sta.kana["カント"].sta.length).reverse();
                        for (let i5 = 1;i5 < temp.i15[1].length;i5++) temp.i15[1][i5 - 1][6] = temp.i15[1][i5][6];
                        //console.log(JSON.parse(JSON.stringify(data2[i])),JSON.parse(JSON.stringify(temp.i15)));
                        if (temp.i15[2].length > 0) {
                            for (let i3 = 0;i3 < temp.i15[2].length;i3++) temp.i15[2][i3][5] = temp.i15[2][i3][4];
                            for (let i3 = 0;i3 < temp.i15[1].length;i3++) {
                                temp.i15[1][i3][4] = temp.i15[1][i3][4] + temp.i15[2][0][4];
                                temp.i15[1][i3][5] = temp.i15[1][i3][5] + temp.i15[2][0][5];
                            }
                        } else {
                            for (let i3 = 0;i3 < temp.i15[1].length;i3++) {
                                temp.i15[1][i3][4] = temp.i15[1][i3][4] + 346.1;
                                temp.i15[1][i3][5] = temp.i15[1][i3][5] + 346.1;
                            }
                        }
                        for (let i3 = 0;i3 < temp.i15[0].length;i3++) {
                            temp.i15[0][i3][4] = temp.i15[0][i3][4] - 21.7;
                            temp.i15[0][i3][5] = temp.i15[0][i3][4] + 4.4;
                        }
                        data2[i].sta = temp.i15.reduce( (newArr,elem) => {return  newArr.concat(elem)}, [] )
                        console.log("岩徳線経由に補正");
                    } info.add(2,"山陽線","岩徳線");
                }
            }
        } else if (data2[i].line == "クレ") {
            if ((data2[i].sta[0][1] == "三原" && data2[i].sta[data2[i].sta.length - 1][1] == "海田市" && (i < 1 || data2[i - 1].length < 2 || data2[i - 1].sta.at(-2)[1] != "東広島")) || (data2[i].sta[0][1] == "海田市" && data2[i].sta[data2[i].sta.length - 1][1] == "三原" && (i + 1 >= data2.length || data2[i + 1].length < 2 || data2[i + 1].sta[1][1] != "東広島"))) { //三原から東広島に抜ける場合（逆を含む）は非適用が正当
                temp.i6 = false;
                console.log("呉線特例");
                toho:for (let i3 of data2) {
                    if (i3.line === "サンヨ") {
                        for (let i4 of i3.sta) {
                            if (/800602|800610/.test(i4[0])) {
                                console.log(i4);
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    }
                } if (!temp.i6) {
                    data2[i].sta = JSON.parse(JSON.stringify(sta.kana["サンヨ"].sta.slice(sta.kana["サンヨ"].sta.findIndex((element) => {return element[0] ===  800601}),sta.kana["サンヨ"].sta.findIndex((element) => {return element[0] ===  800611}) + 1)));
                    if (data2[i].sta3[0][1] == "海田市") {
                        data2[i].sta = data2[i].sta.reverse();
                        for (let i5 = 1;i5 < data2[i].sta.length;i5++) data2[i].sta[i5 - 1][6] = data2[i].sta[i5][6];
                    } info.add(2,"呉線","山陽線");
                } else if (data2.length > i + 1 && data2[i + 1].line == "サンヨ" && data2[i].sta.at(-1)[0] == 800611) temp.c.sh69.kure = 0;
                else if (i > 0 && data2[i - 1].line == "サンヨ" && data2[i].sta[0][0] == 800611) temp.c.sh69.kure = 1;
            }
        } else if (data2[i].line == "ハコタ2") {
            if ((data2[i].sta[0][1] == "大沼" && data2[i].sta[data2[i].sta.length - 1][1] == "森") || (data2[i].sta[0][1] == "森" && data2[i].sta[data2[i].sta.length - 1][1] == "大沼")){
                temp.i6 = false;
                console.log("函館線補正");
                toho:for (let i3 of data2) {
                    if (i3.line === "ハコタ") {
                        for (let i4 of i3.sta) {
                            if (/140109|1401110|140111/.test(i4[0])) {
                                console.log(i4);
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    }
                } if (!temp.i6) {
                    data2[i].sta = JSON.parse(JSON.stringify(sta.kana["ハコタ"].sta.slice(sta.kana["ハコタ"].sta.findIndex((element) => {return element[0] ===  140108}),sta.kana["ハコタ"].sta.findIndex((element) => {return element[0] ===  140114}) + 1)));
                    if (data2[i].sta3[0][1] == "森") {
                        data2[i].sta = data2[i].sta.reverse();
                        for (let i5 = 1;i5 < data2[i].sta.length;i5++) data2[i].sta[i5 - 1][6] = data2[i].sta[i5][6];
                    } info.add(2,"東森経由","大沼公園経由");
                }
            }
        } else if (data2[i].line == "トウホ") {
            if ((data2[i].sta.findIndex((e) => e[0] == 441031) != -1) && (data2[i].sta.findIndex((e) => e[0] == 441010) != -1) && (data2[i].sta.findIndex((e) => e[0] == 441005) != -1)){
                temp.i6 = false;
                console.log("尾久経由?");
                toho:for (let i3 of data2) {
                    if (i3.line === "トウホ2") {
                        for (let i4 of i3.sta) {
                            if (/441009|441006/.test(i4[0])) {
                                console.log(i4);
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    } else if (i3.line == "ヤマテ2") {
                        for (let i4 of data2) {
                            if (/441021|441006/.test(i4[0])) {
                                console.log(i4);
                                temp.i6 = true;
                                break toho;
                            }
                        }
                    }
                } if (temp.i6) {
                    temp.i6 = data2[i].sta.findIndex((e) => e[0] == 441031);
                    if (data2[i].sta.at(-1)[4] - data2[i].sta[0][4] > 0) {
                        for (let i5 = temp.i6 + 1;i5 < data2[i].sta.length;i5++) data2[i].sta[i5][4] += 0.2;
                    } else {
                        for (let i5 = temp.i6 + 1;i5 < data2[i].sta.length;i5++) data2[i].sta[i5][4] -= 0.2;
                    }
                    info.add(0,"尾久経由の営業㌔で計算");
                    temp.c.sh69.oku = 0;
                }
            }
        } else if (data2[i].line == "シンカ") { //山陽新幹線で新大阪発着の場合
            if (data2[i].sta[data2[i].sta.length - 1][0] == 610155 && data2[i].sta[data2[i].sta.length - 2][0] == 610156){
                data2[i].sta[data2[i].sta.length - 1][7][1] = -3.8; //山陽新幹線上の仮想大阪駅特例のため
                if (sets.k160 && data2[i].sta.length > 2 && data2[i].sta.at(-3)[0] == 610609) {
                        if (data2.length < 6) {
                        temp.c.sh70.sn = 1;
                        sh70 = true;
                        } else temp.c.sh70.sn = 0;
                    if ((data2.length - 2 > i && data2[i + 1].line == "トウカ" && /^オオサ1$|^オオサ2$/.test(data2[i + 2].line)) || (data2.length - 2 == i && data2[i + 1].line == "トウカ" && data2[i + 1].sta.at(-1)[0] == 610130)) temp.c.sh70.sn += 10;
                }
            } else if (data2[i].sta[0][0] == 610155 && data2[i].sta[1][0] == 610156) {
                data2[i].sta[0][7][1] = -3.8; //山陽新幹線上の仮想大阪駅特例のため
                if (sets.k160 && data2[i].sta.length > 2 && data2[i].sta[2][0] == 610609) {
                        if (data2.length < 6) {
                        temp.c.sh70.sn = 3;
                        sh70 = true;
                        } else temp.c.sh70.sn = 2;
                    if ((i > 1 && data2[i - 1].line == "トウカ" && /^オオサ1$|^オオサ2$/.test(data2[i - 2].line)) || (i == 1 && data2[i - 1].line == "トウカ" && data2[i - 1].sta[0][0] == 610130)) temp.c.sh70.sn += 10;
                }
            } else if (data2[i].sta.length == 2 && (data2[i].sta[0][0] == 440101 || data2[i].sta.at(-1)[0] == 440101)) {
                sh70 = true;
                temp.c.sh70.ts = 0;
            }
        } else if (data2[i].line == "シヨハ") {
            if (data2[i].sta.length == 2 && ((data2[i].sta[0][0] == 441103 && data2[i].sta[1][0] == 441104) || (data2[i].sta[0][0] == 441104 && data2[i].sta[1][0] == 441103))) {
                temp.dup = true;
                info.add(0,"常磐線/北千住・綾瀬間のみの利用はできません。");
            }
        } else if (/^トホシ$|^ホクシ$|^シヨシ$/.test(data2[i].line)) {
            if (data2[i].sta.length == 2 && (data2[i].sta[0][0] == 440101 || data2[i].sta.at(-1)[0] == 440101)) {
                sh70 = true;
                temp.c.sh70.ut = 0;
            }
        } else if (data2[i].line === "オオサ2") {
            if (temp.c.sh69.osa > -1);
            else if (temp.c.city[0][0][0] == void 0 && temp.c.city[1][0][0] == void 0) temp.c.sh69.osa = 0;
            else if (temp.c.city[0][0][0] == 7) temp.c.sh69.osa = 1;
            else if (temp.c.city[1][0][0] == 7) temp.c.sh69.osa = 2;
            else if (temp.c.city[1][0][0] != void 0) temp.c.sh69.osa = 3;
        }
        if (data2[i].sta[1][6] == undefined || data2[i].sta[1][6] == '') data2[i].sta[1][6] = data2[i].sta[0][6];
        temp.i4 = [data2[i].sta[0][6].numtoarr(),data2[i].sta[1][6].numtoarr()];
        if (/[2347]/.test(temp.i4[0][2]) == false) {
            temp.c.flag[3] = false; //東京電車特定区間のフラグを折る
            temp.c.flag[4] = false; //大阪電車特定区間のフラグを折る
        }if (temp.i4[0][2] != 3) temp.c.flag[1] = false; //山手線内のフラグを折る
        if (/[16]/.test(temp.i4[0][0]) == false) temp.c.flag[2] = false; //70条区間のフラグを折る
        if (/[05678]/.test(temp.i4[0][0]) && sh70 != true) temp.c.flag[5] = false; //近郊区間のフラグを折る
        if (temp.i4[0][1] == 2) temp.c.flag[4] = false; //大阪電車特定区間のフラグを折る
        else if (temp.i4[0][1] == 4) temp.c.flag[3] = false; //東京電車特定区間のフラグを折る
        if (temp.i4[0][0] != 8) temp.c.flag[8] = false; //名古屋圏鉄道バリアフリー料金加算のフラグを折る
        if (i > 0) k70(i,0);
        for (let i2 = 1;i2 < data2[i].sta.length - 1;i2++) {
            if (data2[i].line == "シンカ" && ((data2[i].sta[i2 - 1][0] == 800665 && data2[i].sta[i2][0] == 800638) || (data2[i].sta[i2 - 1][0] == 800638 && data2[i].sta[i2][0] == 800665))){
                temp.c.kiro[0][0] -= 65.4;
                temp.c.kiro[0][1] += 43.7;
                temp.c.kiro[0][2] += 48.1;
                temp.c.kiro[4][0] -= 65.4;
                temp.c.kiro[4][1] += 43.7;
                temp.c.kiro[4][2] += 48.1;
            } fcity(i,i2);
            if (data2[i].sta[i2 - 1][6] !== data2[i].sta[i2][6]) {
                temp.i4 = [data2[i].sta[i2 - 1][6].numtoarr(),data2[i].sta[i2][6].numtoarr()];
                if (/[123467]/.test(temp.i4[1][2]) == false) {
                    temp.c.flag[3] = false; //東京電車特定区間のフラグを折る
                    temp.c.flag[4] = false; //大阪電車特定区間のフラグを折る
                }if (temp.i4[1][2] != 3) temp.c.flag[1] = false; //山手線内のフラグを折る
                if (/[16]/.test(temp.i4[1][0]) == false) temp.c.flag[2] = false; //70条区間のフラグを折る
                if (/[05678]/.test(temp.i4[1][0])) temp.c.flag[5] = false; //近郊区間のフラグを折る
                if (temp.i4[1][1] == 2) temp.c.flag[4] = false; //大阪電車特定区間のフラグを折る
                else if (temp.i4[1][1] == 4) temp.c.flag[3] = false; //東京電車特定区間のフラグを折る
                if (temp.i4[1][0] != 8) temp.c.flag[8] = false; //名古屋圏鉄道バリアフリー料金加算のフラグを折る
                k70(i,i2);
                if (temp.i4[0][1] != temp.i4[1][1] || (temp.i4[0][2] == 0 && temp.i4[1][2] == 1) || (temp.i4[0][2] == 1 && temp.i4[1][2] == 0)) { //すなわち会社が違うOR幹線と地方交通線が違うなら
                    //console.log("diffirent");
                    if (temp.i4[0][2] == 1) {
                        temp.c.kiro[temp.i4[0][1]][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                        temp.c.kiro[0][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                        temp.c.kiro[temp.i4[0][1]][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
                        temp.c.kiro[0][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
                    } else {
                        temp.c.kiro[temp.i4[0][1]][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                        temp.c.kiro[0][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                    }
                    temp.i3 = i2;
                }
            }
        }
        if (data2[i].line == "シンカ" && ((data2[i].sta[data2[i].sta.length - 2][0] == 800665 && data2[i].sta[data2[i].sta.length - 1][0] == 800638) || (data2[i].sta[data2[i].sta.length - 2][0] == 800638 && data2[i].sta[data2[i].sta.length - 1][0] == 800665))){
            temp.c.kiro[0][0] -= 65.4;
            temp.c.kiro[0][1] += 43.7;
            temp.c.kiro[0][2] += 48.1;
            temp.c.kiro[4][0] -= 65.4;
            temp.c.kiro[4][1] += 43.7;
            temp.c.kiro[4][2] += 48.1;
        } fcity(i,data2[i].sta.length - 1);
        k70(i,data2[i].sta.length - 1);
        temp.i4 = [data2[i].sta[data2[i].sta.length - 2][6].numtoarr(),[]];
        if (data2[i].sta[data2[i].sta.length - 2][6] % 10 == 1) {
            temp.c.kiro[temp.i4[0][1]][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[data2[i].sta.length - 1][4]);
            temp.c.kiro[temp.i4[0][1]][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[data2[i].sta.length - 1][5]);
            temp.c.kiro[0][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[data2[i].sta.length - 1][4]);
            temp.c.kiro[0][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[data2[i].sta.length - 1][5]);
        } else {
            temp.c.kiro[temp.i4[0][1]][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[data2[i].sta.length - 1][4]);
            temp.c.kiro[0][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[data2[i].sta.length - 1][4]);
        }
        if (i + 1 <= data2.length - 1 && data2[i + 1].line.toString().typec() == 2) data3.push(data2[i].sta.at(-1));
    } data3.push(data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1]);
    data4.push(data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1]);
    if (!hosei70 /*&& temp.c.k70h < 3*/ && data3.length > 1 && data2[0].sta.length > 1 && /440101|440106|442207|441005|441010|431203/.test(data2[0].sta[0][0]) && /441301|440164|440107|440510|441011|441080|441018|441101|431204|440145|440101|440106/.test(data2[0].sta[1][0])) {
        temp.c.k70.unshift([[,[]],[data2[0].sta[0][0],[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]]],[],void 0]);
        //temp.c.k70h = 99;//70条区間発のため、もう一度70条区間を通過する場合に70条区間を補正しない。
    } if (!hosei70 && temp.c.k70.length > 0 /*&& temp.c.k70[0][0][0] != undefined && temp.c.k70.at(-1)[1][0] != undefined && temp.c.k70h == 2*/ && temp.c.k70p[0] == false) { //70条区間補正
        let i12 = 0;
        temp.k70dc = [];
        if (temp.c.k70[0][0][0] == void 0) {
            for (;i12 < data3.length;i12++) {
                if (data3[i12][0] == temp.c.k70[0][1][0]) {
                    let i13 = JSON.parse(JSON.stringify(data3.slice(0,i12 + 1)));
                    temp.c.k70[0][0][2] = [...Array(i13.length)].map((_,ir) => i13[ir][0]);
                    temp.k70dc.push(temp.c.k70[0][0][2]);
                    break;
                }
            }
        } if (temp.c.k70.at(-1)[1][0] == void 0) {
            for (;i12 < data3.length;i12++) {
                if (data3[i12][0] == temp.c.k70.at(-1)[0][0]) {
                    let i13 = JSON.parse(JSON.stringify(data3.slice(i12)));
                    temp.c.k70.at(-1)[0][2] = [...Array(i13.length)].map((_,ir) => i13[ir][0]);
                    temp.k70dc.push(temp.c.k70.at(-1)[0][2]);
                    break;
                }
            }
        } 
        for (let i11 = 0;i11 < temp.c.k70.length;i11++) {
            if (temp.c.k70[i11][0][0] == undefined || temp.c.k70[i11][1][0] == undefined) continue;
            for (let i2 = 0;i2 < data.k70.length;i2++) {
                if ((temp.c.k70[i11][0][0] == data.k70[i2][0] && temp.c.k70[i11][1][0] == data.k70[i2][1]) || (temp.c.k70[i11][1][0] == data.k70[i2][0] && temp.c.k70[i11][0][0] == data.k70[i2][1])) {
                    temp.c.k70[i11][3] = i2;
                    temp.k70dc.push(data.k70[i2][0],data.k70[i2][1],data.k70[i2][4]);
                }
            }
        }
        temp.k70dc = temp.k70dc.flat();
        if (temp.k70dc.length > 0 && temp.k70dc.length == [...new Set(temp.k70dc)].length) {
            for (let i11 = 0;i11 < temp.c.k70.length;i11++) {
                if (temp.c.k70[i11][0][0] == undefined || temp.c.k70[i11][1][0] == undefined) {
                    continue;   
                }
                let i2 = temp.c.k70[i11][3];
                if (i2 == void 0) continue; //data.k70に登録がない70条区間の出入り口を利用する場合
                temp.k70b = [[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]];
                for (let i3 = 0;i3 < 7;i3++) {
                    temp.k70b[i3][0] = temp.c.k70[i11][1][1][i3][0] - temp.c.k70[i11][0][1][i3][0];
                    temp.k70b[i3][1] = temp.c.k70[i11][1][1][i3][1] - temp.c.k70[i11][0][1][i3][1];
                    temp.k70b[i3][2] = temp.c.k70[i11][1][1][i3][2] - temp.c.k70[i11][0][1][i3][2];
                }
                if (temp.k70b[3][0] > 0) {
                    temp.c.kiro[3][0] -= temp.k70b[3][0];
                    //temp.c.kiro[2][0] += temp.k70b[3][0];
                } if (sets.k70_2 && ((temp.c.sh70.keiyo == 1 && temp.c.k70[i11][0][0] == 440101 && /^441003$|^441005$|^441010$/.test(temp.c.k70[i11][1][0])) || (temp.c.sh70.keiyo == 0 && temp.c.k70[i11][1][0] == 440101 && /^441003$|^441005$|^441010$/.test(temp.c.k70[i11][0][0]))) && !data3.some(e => /431204$|^431211$|^431218$|^431401$/.test(e[0]))){
                    temp.k70b[2][0] += 3.4;
                    info.add(0,"70条2項適用")
                }
                temp.c.kiro[2][0] -= temp.k70b[2][0];
                temp.c.kiro[2][0] += data.k70[i2][2];
                temp.c.kiro[0][0] -= temp.k70b[2][0];
                temp.c.kiro[0][0] += data.k70[i2][2];
                if (temp.c.city[1][0][0] != 2) {
                    if (temp.k70b[3][0] > 0) temp.c.city[1][1][3][0] -= temp.k70b[3][0];
                    temp.c.city[1][1][2][0] -= temp.k70b[2][0];
                    temp.c.city[1][1][2][0] += data.k70[i2][2];
                    temp.c.city[1][1][0][0] -= temp.k70b[2][0];
                    temp.c.city[1][1][0][0] += data.k70[i2][2];
                } if (temp.c.city[0][0][0] == 2 && temp.c.cityh[2] == 1) {
                    if (temp.k70b[3][0] > 0) temp.c.city[1][1][3][0] -= temp.k70b[3][0];
                    temp.c.city[0][1][2][0] -= temp.k70b[2][0];
                    temp.c.city[0][1][2][0] += data.k70[i2][2];
                    temp.c.city[0][1][0][0] -= temp.k70b[2][0];
                    temp.c.city[0][1][0][0] += data.k70[i2][2]; 
                }
                if (temp.c.flag[5] && temp.c.sh70.ut == 0) {
                    let k70st = [data.k70[i2][0],data.k70[i2][1],...data.k70[i2][4]];
                    if ([440101,441003].every(e => k70st.includes(e))) temp.c.flag[5] = false;
                    console.log(k70st)
                }
                info.add(0,`70条区間補正(${i11}/${temp.c.k70[i11][0][0]}-${temp.c.k70[i11][1][0]})`);
            }
        } else temp.c.flag[7] = false; //2026.09.13追記、あってるか知らぬ
    } else temp.c.flag[7] = false;
    data5 = {};
    temp.c.t = [//分岐駅通過特例用データ格納位置
        //[始点からの最小駅数,終着からの最小駅数,重複判明駅,分岐先路線の最初の駅,[履歴を削除する駅],どれぐらい判定をスキップするか,削除距離,削除する距離の会社,区間名称]
        [3,4,441004,441101,["441004","441003"],1,4.4,2,"上野-日暮里"],
        [2,3,301129,301152,["301131"],0,6,2,"長岡-宮内"],
        [3,4,220811,231512,["220810","220811"],1,9.6,2,"山形-羽前千歳"],
        [2,3,220811,221601,["220810"],0,3.8,2,"山形-北山形"],
        [2,3,231006,421439,["231007"],0,9.8,2,"郡山-安積永盛"],
        [3,4,411013,411091,["411012","411013"],1,23.4,2,"宇都宮-宝積寺"],
        [3,4,530142,530522,["530142","530116"],1,6.6,3,"名古屋-金山"],
        [5,6,650609,650402,["650608","650609","650610","650611"],3,31.8,4,"岡山-倉敷"],
        [4,5,650631,651112,["650608","650631","650627"],2,14.6,4,"岡山-東岡山"],
        [2,3,912031,912041,["912032"],0,3.2,2,"長崎-浦上"],
        [5,6,930149,931501,["930121","930149","930122","930147"],3,21.8,6,"熊本-宇土"],
    ];temp.c.t2 = new Array(5).fill(false);
    temp.c.t3 = {};
    temp.i16 = true;
    if (temp.c.city[1][0][0] == undefined) temp.i16 = false;
    temp.i17 = false;
    temp.i18 = true;
    if (temp.c.city[0][0][0] == undefined) temp.i18 = false;
    for (let i = 0;i < data3.length;i++) {
        if (data3[i][0] == temp.c.city[1][2]) temp.i16 = false;
        else if (data3[i][0] == temp.c.city[0][2]) temp.i18 = false;
        if ((i > 1 && i < data3.length - 1 && data3[i + 1][0] == 910127 && data3[i][0] == 910106 && data3[i - 1][0] == 910107 && data3[i - 2][0] == 910501) || (i > 0 && i < data3.length - 2 && data3[i - 1][0] == 910127 && data3[i][0] == 910106 && data3[i + 1][0] == 910107 && data3[i + 2][0] == 910501)) {
            temp.i17 = true;
            temp.c.kiro[0][0] -= 1.6;
            temp.c.kiro[4][0] -= 0.8;
            temp.c.kiro[6][0] -= 0.8;
            if (temp.i16) {
                temp.c.city[1][1][0][0] -= 1.6;
                temp.c.city[1][1][4][0] -= 0.8;
                temp.c.city[1][1][6][0] -= 0.8;
            } else if (temp.i18) {
                temp.c.city[0][1][0][0] -= 1.6;
                temp.c.city[0][1][4][0] -= 0.8;
                temp.c.city[0][1][6][0] -= 0.8;
            } info.add(1,"小倉-西小倉");
            temp.c.t2[0] = true;
        } else if ((i >= 4 && i <= data3.length - 3 && data3[i + 2][0] == 800601 && data3[i][0] == 800613 && data3[i - 3][0] == 800611 && data3[i - 4][0] == 801523 && (data3.length == i + 3 || data3[i + 3][0] != 801501)) || (i >= 2 && i <= data3.length - 5 && data3[i - 2][0] == 800601 && data3[i][0] == 800613 && data3[i + 3][0] == 800611 && data3[i + 4][0] == 801523 && (i == 2 || data3[i - 3][0] != 801501))) {
            if (kaitaichi.m);//info.add(0,"広島-海田市間分岐駅通過特例非適用");
            else {
                temp.i17 = true;
                temp.c.kiro[0][0] -= 12.8;
                temp.c.kiro[4][0] -= 12.8;
                if (temp.i16) {
                    temp.c.city[1][1][0][0] -= 12.8;
                    temp.c.city[1][1][4][0] -= 12.8;
                } else if (temp.i18) {
                    temp.c.city[0][1][0][0] -= 12.8;
                    temp.c.city[0][1][4][0] -= 12.8;
                } info.add(1,"広島-海田市");
                temp.c.t2[1] = true;
            }
        } else if (i >= 2 && ((data3[i - 2][0] == 441089 && data3[i - 1][0] == 441018 && data3[i][0] == 441003) || (data3[i - 2][0] == 441003 && data3[i - 1][0] == 441018 && data3[i][0] == 441089))) {
            temp.dup = true;
            info.add(0,"所謂北与野問題に該当するため発売不可");
        }
    }
    temp.i16 = true;
    if (temp.c.city[1][0][0] == undefined) temp.i16 = false;
    toho2:for (let i = 0;i < data4.length;i++) {
        if (data4[i][0] == temp.c.city[1][2]) temp.i16 = false;
        if (data4.length > i + 9 && ((data4[i][0] == 610130 && data4[i + 4][0] == 620504 && data4[i + 9][0] == 620831) || (data4[i][0] == 620831 && data4[i + 5][0] == 620504 && data4[i + 9][0] == 610130))) {
            if (data4.some((e) => /^610513$|^610511$|^610506$/.test(e[0])));
            else {
                temp.c.kiro[4][0] -= 0.3;
                temp.c.kiro[0][0] -= 0.3;
                info.add(2,"(環)福島経由","天満");
if (temp.c.city[1][0][0] !== 7 && temp.c.city[1][0][0] != undefined) {
                            if (temp.c.city[0][0][0] == 7 || temp.c.sh69.osa);
                            else {
                            temp.c.city[1][1][4][0] -= 0.3;
                            temp.c.city[1][1][0][0] -= 0.3;
                            }
                        } else if (temp.c.city[0][0][0] == 7 && temp.c.city[1][0][0] !== 7 && temp.c.sh69.osa < 2) {
                            temp.c.city[0][1][4][0] -= 0.3;
                            temp.c.city[0][1][0][0] -= 0.3;
                        }
            }
        }
        if (data5[data4[i][0].toString()] == undefined) data5[data4[i][0].toString()] = 1;
        else {
            if (i >= 2 && data4[i - 2][0] == data4[i][0] && data5[data4[i - 1][0].toString()] != undefined && data5[data4[i - 1][0].toString()] > 0 && data5[data4[i][0].toString()] != undefined && data5[data4[i][0].toString()] > 0) {
                temp.i12 = true;
                for (let i2 = 0;i2 < temp.c.t.length;i2++) {
                    if ((i <= data4.length - temp.c.t[i2][0] && i >= temp.c.t[i2][1] && ((data4[i][0] == temp.c.t[i2][2] && data4[i + temp.c.t[i2][0] - 1][0] == temp.c.t[i2][3]) || (data4[i][0] == temp.c.t[i2][2] && data4[i - temp.c.t[i2][1]][0] == temp.c.t[i2][3])))) {
                        temp.c.kiro[0][0] -= temp.c.t[i2][6];
                        temp.c.kiro[[temp.c.t[i2][7]]][0] -= temp.c.t[i2][6];
                        if (temp.i16) {
                            temp.c.city[1][1][0][0] -= temp.c.t[i2][6];
                            temp.c.city[1][1][[temp.c.t[i2][7]]][0] -= temp.c.t[i2][6];
                        } info.add(1,temp.c.t[i2][8]);
                        i += temp.c.t[i2][5];
                        for (let i3 = 0;i3 < temp.c.t[i2][4].length;i3++) {
                            data5[temp.c.t[i2][4][i3]]--;
                            delete temp.c.t3[temp.c.t[i2][4][i3].toString()];
                        }
                        temp.i12 = false;
                        break;
                    }
                } if ((i <= data4.length - 2 && i >= 3 && ((data4[i][0] == 610115 && data4[i + 1][0] == 611201) || (data4[i][0] == 610115 && data4[i - 3][0] == 611201)))) {
                    temp.c.kiro[0][0] -= 11;
                    temp.c.kiro[3][0] -= 5.5;
                    temp.c.kiro[4][0] -= 5.5;
                    if (temp.i16) {
                        temp.c.city[1][1][0][0] -= 11;
                        temp.c.city[1][1][3][0] -= 5.5;
                        temp.c.city[1][1][4][0] -= 5.5;
                    } info.add(1,"京都-山科");
                    data5["610116"]--; //京都の履歴削除
                    temp.i12 = false;
                    temp.c.t2[2] = true;
                } else if ((i <= data4.length - 2 && i >= 3 && ((data4[i][0] == 910126 && data4[i + 1][0] == 911608) || (data4[i][0] == 910126 && data4[i - 3][0] == 911608)))) {
                    temp.c.kiro[0][0] -= 3.6;
                    temp.c.kiro[4][0] -= 1.8;
                    temp.c.kiro[6][0] -= 1.8;
                    if (temp.i16) {
                        temp.c.city[1][1][0][0] -= 3.6;
                        temp.c.city[1][1][4][0] -= 1.8;
                        temp.c.city[1][1][6][0] -= 1.8;
                    } info.add(1,"博多-吉塚");
                    data5["910127"]--; //博多の履歴削除
                    temp.i12 = false;
                    temp.c.t2[3] = true;
                } //console.log(i); 
                if (data4[i][0] == 910107 && temp.i17) {
                    temp.i12 = false;
                    temp.i17 = false;   
                } if (temp.i12) {
                    if ((i <= data4.length - 3 && i >= 4 && ((data4[i][0] == 440501 && data4[i + 1][0] == 440502) || (data4[i][0] == 440501 && data4[i - 3][0] == 440502)))) {
                        if (!temp.c.flag[7]) {
                            temp.c.kiro[0][0] -= 2.6;
                            temp.c.kiro[2][0] -= 2.6;
                        } info.add(1,"神田-東京");
                        temp.c.t2[4] = true;
                        data5["440101"]--; //東京の履歴削除
                    } else {
                        //info.add(0,`経路上に重複駅(△${data4[i][0]},${data4[i][1]}駅)あり`);
                        temp.c.t3[data4[i][0].toString()] = data4[i];
                        //temp.dup = true;
                        data5[data4[i][0].toString()]++;
                    }
                }
            } else if (i == data4.length - 1) { //単なる終着駅で重複が発生していた場合
                if (data2.length < 2) break;
                else if (sta.shinka.some(e => e == data2.at(-1).line || e == data2.at(-2).line)) {
                for (let i8 = 0;i8 < sta.bk.length;i8++) { //規則第16条の2で別線とは見なせない区間
                    
                    if (sta.bk[i8][0] == data2.at(-1).sta.at(-1)[0] && data2.at(-1).sta[0][0] == sta.bk[i8][1]) {
                        if (data2.at(-2).sta.some(e => e[0] == sta.bk[i8][0])) {
                        console.log("名古屋・尾張一宮・米原・岐阜羽島・名古屋のような経路が構成されているため発売不可・重複駅扱い");
                        info.add(0,`経路上に重複駅(△${data4[i][0]}/${data4[i][1]}駅)あり`);
                        temp.dup = true;
                        }
                    break;
                    } else if (sta.bk[i8][1] == data2.at(-1).sta.at(-1)[0] && data2.at(-1).sta[0][0] == sta.bk[i8][0]) {
                        if (data2.at(-2).sta.some(e => e[0] == sta.bk[i8][1])) {
                        console.log("名古屋・尾張一宮・米原・岐阜羽島・名古屋のような経路が構成されているため発売不可・重複駅扱い");
                        info.add(0,`経路上に重複駅(△${data4[i][0]}/${data4[i][1]}駅)あり`);
                        temp.dup = true;
                        }
                    break;
                    }
                }
                } temp.bkobe = false; 
                if (data2.length < 3);
                else if (610155 == data2.at(-1).sta.at(-1)[0]) {
                    if (data2.at(-1).sta[0][0] == 610609) {
                    if (data2.at(-2).sta[0][0] == 610145 && data2.at(-3).sta.some(e => e[0] == 610155)) temp.bkobe = true;
                    } else if (data2.at(-1).sta[0][0] == 610145 && data2.at(-2).sta[0][0] == 610609) {
                    if (data2.at(-3).sta.some(e => e[0] == 610155)) temp.bkobe = true;
                    //console.log(temp.bkobe);
                    } console.log(temp.bkobe);
                } else if (610609 == data2.at(-1).sta.at(-1)[0]) {
                    if (data2.at(-1).sta[0][0] == 610155) {
                    if (data2.at(-2).sta[0][0] == 610145 && data2.at(-3).sta.some(e => e[0] == 610609)) temp.bkobe = true;
                    } else if (data2.at(-1).sta[0][0] == 610145 && data2.at(-2).sta[0][0] == 610155) {
                    if (data2.at(-3).sta.some(e => e[0] == 610609)) temp.bkobe = true;
                    }
                } if (temp.bkobe) {
                    console.log("名古屋・尾張一宮・米原・岐阜羽島・名古屋のような経路が構成されているため発売不可・重複駅扱い");
                    info.add(0,`経路上に重複駅(△${data4[i][0]}/${data4[i][1]}駅)あり`);
                    temp.dup = true;
                };
                break;//単なる終着駅の重複はノーカウント
            }
            else {
                //info.add(0,`経路上に重複駅(△${data4[i][0]},${data4[i][1]}駅)あり`);
                temp.c.t3[data4[i][0].toString()] = data4[i];
                //temp.dup = true;
                data5[data4[i][0].toString()]++;
            }
        }
    }
    /*if (temp.c.cityh[3] == 3 && temp.c.cityh[2] == 2 && temp.c.city[0][0][0] == 2 && temp.c.city[1][0][0] == 2) {
        if (temp.c.city[2][0][0] == 3 && temp.c.city[3][0][0] == void 0) {
            [temp.c.city[0][0],temp.c.city[2][0]] = [[void 0, 0, 0, 0], [void 0, 0, 0, 0]];
        } else if (temp.c.city[2][0][0] == void 0 && temp.c.city[3][0][0] == 3) {
            [temp.c.city[1][0],temp.c.city[3][0]] = [[void 0, 0, 0, 0], [void 0, 0, 0, 0]];
        } //この部分は池袋→三河島　経由:山手・中央東・山手・東海・相模・横浜線・八高・川越線・東北・三河島みたいな場合に適用するもの
    }*/
    for (let i2 = 0; i2 < 4; i2++) {
        if (temp.c.city[i2][0][0] == undefined) continue;
        else if (temp.c.cityh[temp.c.city[i2][0][0]] > 2) temp.c.city[i2][0][0] = undefined;
    }
    if (temp.c.city[2][0][0] == 3 && temp.c.city[3][0][0] == 3) {
        if (temp.c.city[0][0][0] == temp.c.city[1][0][0]);
        else if ((temp.c.city[0][0][0] == 2 && temp.c.city[1][0][0] == void 0) || (temp.c.city[0][0][0] == void 0 && temp.c.city[1][0][0] == 2)) { //強制単駅指定
            [temp.c.city[0][0], temp.c.city[2][0]] = [[void 0, 0, 0, 0], [void 0, 0, 0, 0]];
            [temp.c.city[1][0], temp.c.city[3][0]] = [[void 0, 0, 0, 0], [void 0, 0, 0, 0]];
            console.log("強制単駅指定");
        }
    } if (taneki[0] || (/^2$|^3$|^4$|^6$|^7$/.test(temp.c.city[0][0][0]) && /^4$|^5$|^11$|^12$/.test(ptype)) || (/10|11/.test(temp.c.city[0][0][0]) && /^6$|^13$/.test(ptype))) { //単駅指定
        [temp.c.city[0][0],temp.c.city[2][0]] = [[void 0,0,0,0],[void 0,0,0,0]];
    } if (taneki[1] || (/^2$|^3$|^4$|^6$|^7$/.test(temp.c.city[1][0][0]) && /^4$|^5$|^11$|^12$/.test(ptype)) || (/10|11/.test(temp.c.city[1][0][0]) && /^6$|^13$/.test(ptype))) {
        [temp.c.city[1][0],temp.c.city[3][0]] = [[void 0,0,0,0],[void 0,0,0,0]];
    } 
    temp.c.sf = [data3[0],data3[data3.length - 1]];
    temp.sf10 = JSON.parse(JSON.stringify(temp.c.sf)); //私鉄連絡の際、JR区間の始点/終点を摘出
    if ((isNaN(data2[0].line) && isNaN(data2.at(-1).line)) || data2.length < 2);
    else {
        if (isNaN(data2[0].line));
        else if (data2.length > 1 && isNaN(data2[1].line)) temp.sf10[0] = data2[1].sta[0];
        else if (data2.length > 2 && isNaN(data2[2].line)) temp.sf10[0] = data2[2].sta[0];
        if (isNaN(data2.at(-1).line));
        else if (data2.length > 1 && isNaN(data2.at(-2).line)) temp.sf10[1] = data2.at(-2).sta.at(-1);
        else if (data2.length > 2 && isNaN(data2.at(-3).line)) temp.sf10[1] = data2.at(-3).sta.at(-1);
    } temp.c.sf = temp.sf10;
    temp.sf = [[data3[0][0],data3[0][1],99],[data3[data3.length - 1][0],data3[data3.length - 1][1],999]];
    //console.log(JSON.parse(JSON.stringify(temp.c.city)));
    if (temp.c.city[1][0][2] == void 0) temp.c.city[1][0].push(0);

    let tt3 = {fst:false,fin:false,both:false,fsty:false,finy:false,bothy:false,ok0:true,ok1:true,ok2:true,ok3:true};
    if (temp.c.city[0][0][0] === undefined) tt3.ok0 = false;
    else if (temp.c.city[0][0][2] == undefined) temp.c.city[0][0].push(0);
    if (temp.c.city[1][0][0] === undefined) tt3.ok1 =  false;
    else if (temp.c.city[1][0][2] == undefined) temp.c.city[1][0].push(0);
    if (temp.c.city[2][0][0] === undefined) tt3.ok2 = false;
    else if (temp.c.city[2][0][2] == undefined) temp.c.city[2][0].push(0);
    if (temp.c.city[3][0][0] === undefined) tt3.ok3 = false;
    else if (temp.c.city[3][0][2] == undefined) temp.c.city[3][0].push(0);
    if (tt3.ok0 && tt3.ok1 && customround(temp.c.city[1][1][0][0] + temp.c.city[1][1][0][1] - temp.c.city[0][1][0][0] - temp.c.city[0][1][0][1] + temp.c.city[0][0][1] + temp.c.city[0][0][2] + temp.c.city[1][0][1] + temp.c.city[1][0][2]) > 200) tt3.both = true;
    if (tt3.ok2 && tt3.ok3 && temp.c.city[2][0][0] == 3 && temp.c.city[3][0][0] == 3 && customround(temp.c.city[3][1][0][0] + temp.c.city[3][1][0][1] - temp.c.city[2][1][0][0] - temp.c.city[2][1][0][1] + temp.c.city[3][0][1] + temp.c.city[3][0][2] + temp.c.city[2][0][1] + temp.c.city[2][0][2]) > 100) tt3.bothy = true;
    if (tt3.ok0 && customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] - temp.c.city[0][1][0][0] - temp.c.city[0][1][0][1] + temp.c.city[0][0][1] + temp.c.city[0][0][2]) > 200) tt3.fst = true;
    if (tt3.ok2 && temp.c.city[2][0][0] == 3 && customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] - temp.c.city[2][1][0][0] - temp.c.city[2][1][0][1] + temp.c.city[2][0][1]) > 100)  tt3.fsty = true;
    if (tt3.ok1 && customround(temp.c.city[1][0][1] + temp.c.city[1][0][2] + temp.c.city[1][1][0][0] + temp.c.city[1][1][0][1]) > 200) tt3.fin = true;
    if (tt3.ok3 && temp.c.city[3][0][0] == 3 && customround(temp.c.city[3][0][1] + temp.c.city[3][0][2] + temp.c.city[3][1][0][0] + temp.c.city[3][1][0][1]) > 100) tt3.finy = true;
    let tt = -1;
    if (tt3.both) tt = 0;
    else if (tt3.fin) tt = 2;
    else if (tt3.fst) tt = 1;
    else if (tt3.bothy) tt = 11;
    else if (tt3.finy) tt = 13;
    else if (tt3.fsty) tt = 12;
    if (temp.c.city[0][0][0] === undefined && temp.c.city[1][0][0] === undefined);
    else if (tt == 1 || tt == 12) {
        console.log("発駅？");
        //if (temp.c.city[0][0][2] == undefined) temp.c.city[0][0].push(0);
        if (tt == 1) {
            if (temp.c.cityh[temp.c.city[0][0][0]] < 3) {
                temp.i7 = temp.c.city[0][0][0];
                [temp.sf[0][0],temp.sf[0][1],temp.sf[0][2]] = [temp.sf2[temp.i7][0],temp.sf2[temp.i7][1],temp.i7];
                //console.log(JSON.parse(JSON.stringify(temp.c.kiro)));
                if (temp.i7 == 0) temp.i7 = 1;
                else if (/10|11/.test(temp.i7)) temp.i7 = 6;
                else if (temp.i7 == 5 || (/2|3/.test(temp.i7) && temp.c.city[0][3])) temp.i7 = 3;
                else if (/1|2|3|4/.test(temp.i7)) temp.i7 = 2;
                else if (/6|7|8|9/.test(temp.i7)) temp.i7 = 4;
                if (temp.c.city[0][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[0][0][1];
                if (temp.c.city[0][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[0][0][2];
                if (temp.c.city[0][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[0][0][3];
                for (let i2 = 0;i2 < 7;i2++) {
                    if (temp.c.city[0][1][i2][0] != undefined) temp.c.kiro[i2][0] -= temp.c.city[0][1][i2][0];
                    if (temp.c.city[0][1][i2][1] != undefined) temp.c.kiro[i2][1] -= temp.c.city[0][1][i2][1];
                    if (temp.c.city[0][1][i2][2] != undefined) temp.c.kiro[i2][2] -= temp.c.city[0][1][i2][2];
                }
                temp.hatsueki = true;
                info.add(0,"発駅/特定都区市内制度適用");
            }
        } else if (tt == 12) {
            if (temp.c.city[2][0][0] == 3 && temp.c.cityh[3] < 3) {
                [temp.sf[0][0],temp.sf[0][1],temp.sf[0][2]] = [temp.sf2[3][0],temp.sf2[3][1],3];
                if (temp.c.city[2][2] == 440106) {
                    if (temp.c.city[2][3] != void 0 && temp.c.city[2][3] == true) temp.c.kiro[3][0] += 6.8;
                    else temp.c.kiro[2][0] += 6.8;
                } else temp.c.kiro[2][0] += temp.c.city[2][0][1];
                for (let i2 = 0;i2 < 7;i2++) {
                    if (temp.c.city[2][1][i2][0] != undefined) temp.c.kiro[i2][0] -= temp.c.city[2][1][i2][0];
                    if (temp.c.city[2][1][i2][1] != undefined) temp.c.kiro[i2][1] -= temp.c.city[2][1][i2][1];
                    if (temp.c.city[2][1][i2][2] != undefined) temp.c.kiro[i2][2] -= temp.c.city[2][1][i2][2];
                }
                info.add(0,"発駅/東京山手線内適用");
                temp.hatsueki = true;
            }
        }
    } else if (tt == 2 || tt == 13) { //着駅に特定都区市内制度を適用する場合
        console.log("着駅?");
        //if (temp.c.city[1][0][2] == undefined) temp.c.city[1][0].push(0);
        //if (temp.c.city[3][0][2] == undefined) temp.c.city[3][0].push(0);
        if (tt == 2) {
            if (temp.c.cityh[temp.c.city[1][0][0]] < 3) {
                temp.i7 = temp.c.city[1][0][0];
                [temp.sf[1][0],temp.sf[1][1],temp.sf[1][2]] = [temp.sf2[temp.i7][0],temp.sf2[temp.i7][1],temp.i7];
                if (temp.i7 == 0) temp.i7 = 1;
                else if (/10|11/.test(temp.i7)) temp.i7 = 6;
                else if (temp.i7 == 5 || (/2|3/.test(temp.i7) && temp.c.city[1][3])) temp.i7 = 3;
                else if (/1|2|3|4/.test(temp.i7)) temp.i7 = 2;
                else if (/6|7|8|9/.test(temp.i7)) temp.i7 = 4;
                temp.c.kiro = JSON.parse(JSON.stringify(temp.c.city[1][1]));
                if (temp.c.city[1][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[1][0][1];
                if (temp.c.city[1][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[1][0][2];
                if (temp.c.city[1][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[1][0][3];
                info.add(0,"着駅/特定都区市内制度適用");
            }
        } else if (tt == 13) {
            if (temp.c.city[3][0][0] == 3 && temp.c.cityh[3] < 3) {
                [temp.sf[1][0],temp.sf[1][1],temp.sf[1][2]] = [temp.sf2[3][0],temp.sf2[3][1],3];
                temp.i7 = 2;
                if (temp.c.city[3][3]) temp.i7 = 3;
                temp.c.kiro = JSON.parse(JSON.stringify(temp.c.city[3][1]));
                if (temp.c.city[3][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[3][0][1];
                if (temp.c.city[3][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[3][0][2];
                if (temp.c.city[3][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[3][0][3];
                info.add(0,"着駅/東京山手線内適用");
            }
        }
    }/* else if (/4|5|6/.test(ptype)) {
        if (temp.c.city[1][0][2] == undefined) temp.c.city[1][0].push(0);
        if ((/2|3|4|6|7/.test(temp.c.city[0][0][0]) && /2|3|4|6|7/.test(temp.c.city[1][0][0])) || (/10|11/.test(temp.c.city[0][0][0]) && /10|11/.test(temp.c.city[1][0][0])));
        else if (((/2|3|4|6|7/.test(temp.c.city[0][0][0]) && /5/.test(temp.c.city[1][0][0]) && /4|5/.test(ptype)) || /10|11/.test(temp.c.city[0][0][0]) && /6|7|8|9/.test(temp.c.city[1][0][0]) && /6/.test(ptype)) && customround(temp.c.city[1][0][1] + temp.c.city[1][0][2] + temp.c.city[1][1][0][0] + temp.c.city[1][1][0][1]) > 200 && temp.c.cityh[temp.c.city[1][0][0]] < 3) {
            temp.i7 = temp.c.city[1][0][0];
            [temp.sf[1][0],temp.sf[1][1],temp.sf[1][2]] = [temp.sf2[temp.i7][0],temp.sf2[temp.i7][1],temp.i7];
            temp.c.kiro = JSON.parse(JSON.stringify(temp.c.city[1][1]));
            if (/4|5/.test(ptype)) temp.i7 = 3;
            else temp.i7 = 4;
            if (temp.c.city[1][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[1][0][1];
            if (temp.c.city[1][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[1][0][2];
            if (temp.c.city[1][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[1][0][3];
            info.add(0,"着駅/特定都区市内制度適用");
        } else if (((/2|3|4|6|7/.test(temp.c.city[1][0][0]) && /5/.test(temp.c.city[0][0][0]) && /4|5/.test(ptype)) || (/10|11/.test(temp.c.city[1][0][0]) && /6|7|8|9/.test(temp.c.city[0][0][0]) && /6/.test(ptype))) && customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] - temp.c.city[0][1][0][0] - temp.c.city[0][1][0][1]) > 200 && temp.c.cityh[temp.c.city[0][0][0]] < 3) {
            temp.i7 = temp.c.city[0][0][0];
            [temp.sf[0][0],temp.sf[0][1],temp.sf[0][2]] = [temp.sf2[temp.i7][0],temp.sf2[temp.i7][1],temp.i7];
            if (/4|5/.test(ptype)) temp.i7 = 3;
            else temp.i7 = 4;
            if (temp.c.city[0][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[0][0][1];
            if (temp.c.city[0][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[0][0][2];
            if (temp.c.city[0][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[0][0][3];
            for (let i2 = 0;i2 < 7;i2++) {
                if (temp.c.city[0][1][i2][0] != undefined) temp.c.kiro[i2][0] -= temp.c.city[0][1][i2][0];
                if (temp.c.city[0][1][i2][1] != undefined) temp.c.kiro[i2][1] -= temp.c.city[0][1][i2][1];
                if (temp.c.city[0][1][i2][2] != undefined) temp.c.kiro[i2][2] -= temp.c.city[0][1][i2][2];
            } info.add(0,"発駅/特定都区市内制度適用");
        }
    }*/
    else { //発着駅両方に特定都区市内制度を適用する場合
        /*if (temp.c.city[0][0][2] == undefined) temp.c.city[0][0].push(0);
        if (temp.c.city[1][0][2] == undefined) temp.c.city[1][0].push(0);
        if (temp.c.city[2][0][2] == undefined) temp.c.city[2][0].push(0);
        if (temp.c.city[3][0][2] == undefined) temp.c.city[3][0].push(0);*/
        if (tt == 0) {
            if (temp.c.cityh[temp.c.city[1][0][0]] < 3) {
                temp.i7 = temp.c.city[0][0][0];
                [temp.sf[0][0],temp.sf[0][1],temp.sf[0][2]] = [temp.sf2[temp.i7][0],temp.sf2[temp.i7][1],temp.i7];
                if (temp.i7 == 0) temp.i7 = 1;
                else if (/10|11/.test(temp.i7)) temp.i7 = 6;
                else if (temp.i7 == 5 || (/2|3/.test(temp.i7)  && temp.c.city[0][3])) temp.i7 = 3;
                else if (/1|2|3|4/.test(temp.i7)) temp.i7 = 2;
                else if (/6|7|8|9/.test(temp.i7)) temp.i7 = 4;
                temp.i20 = temp.c.kiro[3][0];
                temp.c.kiro = JSON.parse(JSON.stringify(temp.c.city[1][1]));
                if (temp.c.city[0][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[0][0][1];
                if (temp.c.city[0][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[0][0][2];
                if (temp.c.city[0][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[0][0][3];
                for (let i2 = 0;i2 < 7;i2++) {
                    if (temp.c.city[0][1][i2][0] != undefined) temp.c.kiro[i2][0] -= temp.c.city[0][1][i2][0];
                    if (temp.c.city[0][1][i2][1] != undefined) temp.c.kiro[i2][1] -= temp.c.city[0][1][i2][1];
                    if (temp.c.city[0][1][i2][2] != undefined) temp.c.kiro[i2][2] -= temp.c.city[0][1][i2][2];
                }
                temp.i7 = temp.c.city[1][0][0];
                [temp.sf[1][0],temp.sf[1][1],temp.sf[1][2]] = [temp.sf2[temp.i7][0],temp.sf2[temp.i7][1],temp.i7];
                if (temp.i7 == 0) temp.i7 = 1;
                else if (temp.i7 == 5 || (/2|3/.test(temp.i7) && temp.c.city[1][3])) temp.i7 = 3;
                else if (/1|2|3|4/.test(temp.i7)) temp.i7 = 2;
                else if (/6|7|8|9/.test(temp.i7)) temp.i7 = 4;
                else if (/10|11/.test(temp.i7)) temp.i7 = 6;
                if (temp.c.city[1][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[1][0][1];
                if (temp.c.city[1][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[1][0][2];
                if (temp.c.city[1][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[1][0][3];
                info.add(0,"発着駅/特定都区市内制度適用");
            }
        } else if (tt == 11) {
            if (temp.c.city[2][0][0] == 3 && temp.c.city[3][0][0] == 3) {
                [temp.sf[0][0],temp.sf[0][1],temp.sf[0][2]] = [temp.sf2[3][0],temp.sf2[3][1],3];
                [temp.sf[1][0],temp.sf[1][1],temp.sf[1][2]] = [temp.sf2[3][0],temp.sf2[3][1],3];
                temp.i20 = temp.c.kiro[3][0];
                temp.c.kiro = JSON.parse(JSON.stringify(temp.c.city[3][1]));
                temp.i7 = 2;
                if (temp.c.city[2][3]) temp.i7 = 3;
                if (temp.c.city[2][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[2][0][1];
                if (temp.c.city[2][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[2][0][2];
                if (temp.c.city[2][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[2][0][3];
                temp.i7 = 2;
                if (temp.c.city[3][3]) temp.i7 = 3;
                if (temp.c.city[3][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[3][0][1];
                if (temp.c.city[3][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[3][0][2];
                if (temp.c.city[3][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[3][0][3];
                for (let i2 = 0;i2 < 7;i2++) {
                    if (temp.c.city[2][1][i2][0] != undefined) temp.c.kiro[i2][0] -= temp.c.city[2][1][i2][0];
                    if (temp.c.city[2][1][i2][1] != undefined) temp.c.kiro[i2][1] -= temp.c.city[2][1][i2][1];
                    if (temp.c.city[2][1][i2][2] != undefined) temp.c.kiro[i2][2] -= temp.c.city[2][1][i2][2];
                }
                info.add(0,"発着駅/東京山手線内適用");
            }
        } /*else if (!((/2|3|4|6|7/.test(temp.c.city[1][0][0]) && /4|5/.test(ptype)) || (/10|11/.test(temp.c.city[1][0][0]) && /6/.test(ptype))) && (temp.c.city[0][0][0] != undefined && temp.c.city[1][0][0] != void 0 && temp.c.city[0][0][0] != temp.c.city[1][0][0])) { //着駅に特定都区市内制度を適用する場合
            console.log("着駅?");//杉本町→南大高のような場合では、着駅に優先して特定都区市内制度を適用させる。
            if (temp.c.city[1][0][2] == undefined) temp.c.city[1][0].push(0);
            if (temp.c.city[3][0][2] == undefined) temp.c.city[3][0].push(0);
            if (customround(temp.c.city[1][0][1] + temp.c.city[1][0][2] + temp.c.city[1][1][0][0] + temp.c.city[1][1][0][1]) > 200) {
                if (temp.c.cityh[temp.c.city[1][0][0]] < 3) {
                    temp.i7 = temp.c.city[1][0][0];
                    [temp.sf[1][0],temp.sf[1][1],temp.sf[1][2]] = [temp.sf2[temp.i7][0],temp.sf2[temp.i7][1],temp.i7];
                    if (temp.i7 == 0) temp.i7 = 1;
                    else if (/10|11/.test(temp.i7)) temp.i7 = 6;
                    else if (temp.i7 == 5 || (/2|3/.test(temp.i7) && temp.c.city[1][3])) temp.i7 = 3;
                    else if (/1|2|3|4/.test(temp.i7)) temp.i7 = 2;
                    else if (/6|7|8|9/.test(temp.i7)) temp.i7 = 4;
                    temp.c.kiro = JSON.parse(JSON.stringify(temp.c.city[1][1]));
                    if (temp.c.city[1][0][1] != undefined) temp.c.kiro[temp.i7][0] += temp.c.city[1][0][1];
                    if (temp.c.city[1][0][2] != undefined) temp.c.kiro[temp.i7][1] += temp.c.city[1][0][2];
                    if (temp.c.city[1][0][3] != undefined) temp.c.kiro[temp.i7][2] += temp.c.city[1][0][3];
                    info.add(0,"着駅/特定都区市内制度適用");
                }
            }
        }*/
    } if (temp.sf[0][2] !== 7 && temp.sf[1][2] !== 7) {
        if (/610155|610130/.test(temp.c.sf[0][0])) {
            if (data3.some((e) => e[0] == 610619) && !taneki[0]) {
                [temp.sf[0][0],temp.sf[0][1],temp.sf[0][2]] = [temp.sf2[12][0],temp.sf2[12][1],12];
                if (temp.c.sf[0][0] == 610155 && /610130|610156/.test(data3[1][0])) {
                    temp.c.kiro[4][0] -= 3.8;
                    temp.c.kiro[0][0] -= 3.8;
                } else if (temp.c.sf[0][0] == 610130 && data3[1][0] == 610155 && data3[2][0] == 610156) {
                    temp.c.kiro[4][0] -= 7.6;//大阪→新大阪→新幹線(新神戸)→と進む場合
                    temp.c.kiro[0][0] -= 7.6;
                } info.add(0,"発駅/規則88条適用");
                
            }
        } else if (/610155|610130/.test(temp.c.sf[1][0])) {
            if (data3.some((e) => e[0] == 610619) && !taneki[1]) {
                [temp.sf[1][0],temp.sf[1][1],temp.sf[1][2]] = [temp.sf2[12][0],temp.sf2[12][1],12];
                if (temp.c.sf[1][0] == 610155 && /610130|610156/.test(data3[data3.length - 2][0])) {
                    temp.c.kiro[4][0] -= 3.8;
                    temp.c.kiro[0][0] -= 3.8;
                } else if (temp.c.sf[1][0] == 610130 && data3.at(-2)[0] == 610155 && data3.at(-3)[0] == 610156) {
                    temp.c.kiro[4][0] -= 7.6;
                    temp.c.kiro[0][0] -= 7.6;
                } info.add(0,"着駅/規則88条適用");
            }
        } else if (temp.c.sf[0][0] == 612303 && data3.length > 6) {
            if (data3[6][0] == 610132 || data3[1][0] == 612302) console.log("89条非適用");
            else {
                temp.c.k89 = true;
                temp.c.kiro[4][0] -= 1.2;
                temp.c.kiro[0][0] -= 1.2;
                info.add(0,"89条適用/運賃は大阪からの営業キロで計算<br>有効期間等は北新地から計算/表示から+1.2㌔");
                if (data2.length > 1 && data2.at(-1).sta.length > 1 &&  (data3.at(-1)[0] == 610132 || (data3.at(-1)[0] == 610133 && data3.at(-2)[0] == 610132))) {
                    if (data2.at(-1).line == "トウカ") info.add(0,"実際は発売不可のようだが、マルスでは発売できてしまう");
                }
            }
        } else if (temp.c.sf[1][0] == 612303 && data3.length > 6) {
            if (data3[data3.length - 7][0] == 610132 || data3[data3.length - 2][0] == 612302) console.log("89条非適用");
            else {
                temp.c.k89 = true;
                temp.c.kiro[4][0] -= 1.2;
                temp.c.kiro[0][0] -= 1.2;
                info.add(0,"89条適用/運賃は大阪までの営業キロで計算<br>有効期間等は北新地から計算/表示から+1.2㌔");
                if (data2.length > 1 && data2[0].sta.length > 1 && data3[0][0] == 610132 && data2[0].line == "トウカ") info.add(0,"実際は発売不可のようだが、マルスでは発売できてしまう");
            }
        }
    } temp.c.kiro[0] = [0,0,0];
    for (let i = 1;i < temp.c.kiro.length;i++) {
        if (temp.c.kiro[i][0] + temp.c.kiro[i][2] > 0) {
            temp.c.kiro[0][0] += temp.c.kiro[i][0];
            temp.c.kiro[0][1] += temp.c.kiro[i][1];
            temp.c.kiro[0][2] += temp.c.kiro[i][2];
        }
    } 
    if (!yano.m); //矢野発着かつ糸崎または新尾道を通る場合の特定都区市内の判定に、経路特定区間を適用して西条経由で行う
            else if (data2[0].sta[0][0] == 801523 && temp.sf[0].length > 2 && temp.sf[0][2] == 9 && data2.length > 1) {
                if ((data2[0].hosei !== true) && data2[0].sta.at(-1)[0] == 800601 && ((data2[1].line == "サンヨ" && data2[1].sta[1][0] == 650624) || (data2[1].line == "シンカ" && data2[1].sta[1][1] == 650650))) {
                    if (customround(temp.c.kiro[0][0] - 22) <= 200) { //特定都区市内制度適用を取り消す
                        temp.c.kiro[0][0] -= 9;
                        temp.c.kiro[4][0] -= 9;
                        info.add(0,"西条経由に補正した場合に200㌔以下となるため広島市内適用不可");
                        temp.sf[0] = [801523,"矢野",99];
                    } else {
                        temp.c.kiro[0][0] -= 22;
                        temp.c.kiro[4][0] -= 22;
                        info.add(0,"呉経由を西条経由に補正/マルス非対応");
                        if (data2[0].line == "クレ") data2[0].hkana = "サンヨ";
                    }
                }
            } else if (data2.at(-1).sta.at(-1)[0] == 801523 && temp.sf[1].length > 2 && temp.sf[1][2] == 9 && data2.length > 1) {
                if ((data2.at(-1).hosei !== true) && data2.at(-1).sta[0][0] == 800601 && ((data2.at(-2).line == "サンヨ" && data2.at(-2).sta.at(-2)[0] == 650624) || (data2.at(-2).line == "シンカ" && data2.at(-2).sta.at(-2)[1] == 650650))) {
                    if (customround(temp.c.kiro[0][0] - 22) <= 200) { //特定都区市内制度適用を取り消す
                        temp.c.kiro[0][0] -= 9;
                        temp.c.kiro[4][0] -= 9;
                        info.add(0,"西条経由に補正した場合に200㌔以下となるため広島市内適用不可");
                        temp.sf[1] = [801523,"矢野",99];
                    } else {
                        temp.c.kiro[0][0] -= 22;
                        temp.c.kiro[4][0] -= 22;
                        info.add(0,"呉経由を西条経由に補正/マルス非対応");
                        if (data2.at(-1).line == "クレ") data2[data2.length - 1].hkana = "サンヨ";
                    }
                }
                }
    for (let it1 = 0;it1 < toku2.length;it1++) {
        if (data2[0].sta[0][0] == toku2[it1].sta && temp.sf[0].length > 2 && temp.sf[0][2] == toku2[it1].sfc && data2.length > 1) {
            if ((data2[0].hosei !== true) && data2[0].sta.at(-1)[0] == toku2[it1].sta2 && (data2[1].sta.length > 1 && toku2[it1].k.some((e) => (e[0] == data2[1].line && e[1] == data2[1].sta[1][0])))) {
                if ("dsta" in toku2[it1] && data3.some(e => toku2[it1].dsta.some(e2 => e2 == e[0]))); //規程109条の対象の場合は無視
                else if (customround(temp.c.kiro[0][0] - toku2[it1].kiro) <= 200) { //特定都区市内制度適用を取り消す
                    temp.c.kiro[0][0] = temp.c.kiro[0][0] - temp.c.city[0][0][1] + temp.c.city[0][1][0][0];
                    temp.c.kiro[2][0] = temp.c.kiro[2][0] - temp.c.city[0][0][1] + temp.c.city[0][1][2][0];
                    info.add(0,`${toku2[it1].mes[1]}経由で計算すると200㌔以下のため発駅方特定都区市内非適用`);
                    temp.sf[0] = [data2[0].sta[0][0],data2[0].sta[0][1],99];
                } else {
                    temp.c.kiro[0][0] -= toku2[it1].kiro;
                    temp.c.kiro[2][0] -= toku2[it1].kiro;
                    info.add(0,`${toku2[it1].mes[0]}経由を${toku2[it1].mes[1]}経由に補正`);
                }
            }
        } else if (data2.at(-1).sta.at(-1)[0] == toku2[it1].sta && temp.sf[1].length > 2 && temp.sf[1][2] == toku2[it1].sfc && data2.length > 1) {
            if ((data2.at(-1).hosei !== true) && data2.at(-1).sta[0][0] == toku2[it1].sta2 && (data2.at(-2).sta.length > 1 && toku2[it1].k.some((e) => (e[0] == data2.at(-2).line && e[1] == data2.at(-2).sta.at(-2)[0])))) {
                if ("dsta" in toku2[it1] && data3.some(e => toku2[it1].dsta.some(e2 => e2 == e[0]))); //規程109条の対象の場合は無視
                else if (customround(temp.c.kiro[0][0] - toku2[it1].kiro) <= 200) { //特定都区市内制度適用を取り消す
                    temp.c.kiro[0][0] = temp.c.city[1][1][0][0];
                    temp.c.kiro[2][0] = temp.c.city[1][1][2][0];
                    info.add(0,`${toku2[it1].mes[1]}経由で計算すると200㌔以下のため着駅方特定都区市内非適用`);
                    temp.sf[1] = [data2.at(-1).sta.at(-1)[0],data2.at(-1).sta.at(-1)[1],99];
                } else {
                    temp.c.kiro[0][0] -= toku2[it1].kiro;
                    temp.c.kiro[2][0] -= toku2[it1].kiro;
                    info.add(0,`${toku2[it1].mes[0]}経由を${toku2[it1].mes[1]}経由に補正`);
                }
            }
        }
    } let sh70_22 = true;
    if (sets.k160 && temp.c.k70.length > 0 && (temp.c.k70[0][0][0] == void 0 || temp.c.k70.at(-1)[1][0] == void 0)) {
        temp.c.k70s = [[],[]];
        let i2sd = [[],[],[]] 
        if (temp.c.k70.length > 0 && temp.c.k70[0][0][0] == void 0 && temp.c.k70[0][1][0] != void 0 && temp.sf[0][2] > 20) {
            if (temp.c.k70[0][1][0] == 440106 && data3?.[data3.findIndex(e => e[0] == 440106) + 1]?.[0] === 440101) temp.c.k70s[0] = {stations:[]};
            else temp.c.k70s[0] = dst(temp.sf10[0][0],temp.c.k70[0][1][0]);
            i2sd[0] = temp.c.k70s[0].stations;
            if (data2[0].sta[0][0] == 441031) {
                if (data2[0].sta[1][0] == 441010) temp.c.k70s[0].distance += 0.3;
                else temp.c.k70s[0].distance -= 0.1;
            }
        } if (temp.c.k70.length > 1) {
            for (let i23 = 0;i23 < temp.c.k70.length;i23++) {
                if ((temp.c.k70[i23][0][0] != void 0 && temp.c.k70[i23][1][0] != void 0) == false) continue;
                if (temp.c.k70[i23][3] != void 0 && typeof temp.c.k70[i23][3] == 'number') {
                    i2sd[1].push(...data.k70[temp.c.k70[i23][3]][4]);
                } else if (temp.c.k70[i23][0][0] != void 0 && temp.c.k70[i23][1][0] != void 0) {
                    let data3s = data3.slice(data3.findIndex(e => e[0] == temp.c.k70[i23][0][0]),data3.findIndex(e => e[0] == temp.c.k70[i23][1][0]) + 1);
                    i2sd[1].push(...[...new Array(data3s.length)].map((_,ir) => data3s[ir][0]));
                }
            }
        } if (temp.c.k70.length > 0 && temp.c.k70.at(-1)[0][0] != void 0 && temp.c.k70.at(-1)[1][0] == void 0 && temp.sf[1][2] > 20) {
            if (temp.c.k70.at(-1)[0][0] == 440106 && data3?.[data3.findIndex(e => e[0] == 440106) - 1]?.[0] === 440101) temp.c.k70s[1] = {stations:[]};
        　　else temp.c.k70s[1] = dst(temp.c.k70.at(-1)[0][0],temp.sf10[1][0]);
            i2sd[2] = temp.c.k70s[1].stations;
            if (data2.at(-1).sta.at(-1)[0] == 441031) {
                if (data2.at(-1).sta.at(-2)[0] == 441010) temp.c.k70s[1].distance += 0.3;
                else temp.c.k70s[1].distance -= 0.1;
            }
        } console.log(i2sd)                                                                                         
        if (new Set([...i2sd[0],...i2sd[1],...i2sd[2]]).size != [...i2sd[0],...i2sd[1],...i2sd[2]].length);// info.add(0,"重複あり");
        else {
        temp.k70b2 = [[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],[[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]]];
        //console.log(JSON.stringify(temp.sf));
        if (i2sd[0].length > 0 && temp.sf[0][2] > 20) {
            let i2d = customround(temp.c.k70s[0].distance);
            for (let i3 = 0;i3 < 7;i3++) {
                temp.k70b2[0][i3][0] = temp.c.k70[0][1][1][i3][0];
                temp.k70b2[0][i3][1] = temp.c.k70[0][1][1][i3][1];
                temp.k70b2[0][i3][2] = temp.c.k70[0][1][1][i3][2];
            }
            if (customround(temp.k70b2[0][2][0]) == i2d) ;//info.add(0,`70条区間最短経路入力済`);
            else if (temp.k70b2[0][3][0] <= 0) {
                temp.c.kiro[2][0] -= temp.k70b2[0][2][0];
                temp.c.kiro[2][0] += i2d;
                temp.c.kiro[0][0] -= temp.k70b2[0][2][0];
                temp.c.kiro[0][0] += i2d;
                info.add(0,`70条区間補正(発駅方/${temp.c.k70[0][1][0]}-${temp.sf10[0][0]})`);
            } if (temp.c.flag[5] && temp.c.sh70.ut == 0 && [440101,441003].every(e => temp.c.k70s[0].stations.includes(e))) temp.c.flag[5] = false;
            sh70_22 = false;
        } else if (temp.sf[0][2] == 3) {
            if (temp.c.city[2][2] == 442203) {
                info.add(0,"70条区間/発駅方/赤羽線経由を王子経由に補正");
                temp.c.kiro[0][0] -= 4.6;
                temp.c.kiro[2][0] -= 4.6;
            } else if (temp.c.city[2][2] == 441001) {
                info.add(0,"70条区間/発駅方/秋葉原経由を馬喰町経由に補正");
                temp.c.kiro[0][0] -= 0.6;
                temp.c.kiro[2][0] -= 0.6;
            }
        }
        if (i2sd[2].length > 0 && temp.sf[1][2] > 20) {
            let i2d = customround(temp.c.k70s[1].distance);
            for (let i3 = 0;i3 < 7;i3++) {
                temp.k70b2[1][i3][0] = - temp.c.k70.at(-1)[0][1][i3][0] + temp.c.kiro[i3][0];
                temp.k70b2[1][i3][1] = - temp.c.k70.at(-1)[0][1][i3][1] + temp.c.kiro[i3][1];
                temp.k70b2[1][i3][2] = - temp.c.k70.at(-1)[0][1][i3][2] + temp.c.kiro[i3][2];
            }
            if (customround(temp.k70b2[1][2][0]) == i2d) ;//info.add(0,`70条区間最短経路入力済`);
            else if (temp.k70b2[1][3][0] <= 0) {
                temp.c.kiro[2][0] -= temp.k70b2[1][2][0];
                temp.c.kiro[2][0] += i2d;
                temp.c.kiro[0][0] -= temp.k70b2[1][2][0];
                temp.c.kiro[0][0] += i2d;
                info.add(0,`70条区間補正(着駅方/${temp.c.k70.at(-1)[0][0]}-${temp.sf10[1][0]})`);
            } if (temp.c.flag[5] && temp.c.sh70.ut == 0 && [440101,441003].every(e => temp.c.k70s[1].stations.includes(e))) temp.c.flag[5] = false;
            sh70_22 = false;
        } else if (temp.sf[1][2] == 3) {
            if (temp.c.city[3][2] == 442203) {
                info.add(0,"70条区間/着駅方/赤羽線経由を王子経由に補正");
                temp.c.kiro[0][0] -= 4.6;
                temp.c.kiro[2][0] -= 4.6;
            } else if (temp.c.city[3][2] == 441001) {
                info.add(0,"70条区間/着駅方/秋葉原経由を馬喰町経由に補正");
                temp.c.kiro[0][0] -= 0.6;
                temp.c.kiro[2][0] -= 0.6;
            }
        }
        }
    } else if (temp.c.flag[5] && temp.c.sh70.ts == 0) {
        let i3si = data2.findIndex(e => e.line == "シンカ");
        if (temp.sf[0][2] > 20 && temp.c.city[0][0][0] == 2) {
                let i3sd = data2.findIndex(e => e.sta.some(e => e[0] == temp.c.city[0][2]));
                if (i3si <= i3sd) temp.c.flag[5] = false; 
        } if (temp.c.flag[5] && temp.sf[1][2] > 20 && temp.c.city[1][0][0] == 2) {
                let i3sd = data2.findIndex(e => e.sta.some(e => e[0] == temp.c.city[1][2]));
                if (i3si >= i3sd) temp.c.flag[5] = false; 
        }
    }
    if (temp.c.flag[5] && sh70_22) {
        if (temp.sf[0][2] == 2 && ((/^441081$|^441010$|^441106|^441003$/.test(temp.c.city[0][2]) && temp.c.sh70.ut == 0)) || (/^440106$|^440164$|^440109$/.test(temp.c.city[0][2]) && temp.c.sh70.ts == 0)) {
            temp.c.flag[5] = false;
        } else if (temp.sf[0][2] == 3 && ((/^442203$|^441006$|^441005$|^441003$/.test(temp.c.city[2][2]) && temp.c.sh70.ut == 0)) || (/^440106$/.test(temp.c.city[2][2]) && temp.c.sh70.ts == 0)) {
            temp.c.flag[5] = false;
        } else if (temp.sf[1][2] == 2 && ((/^441081$|^441010$|^441106|^441003$/.test(temp.c.city[1][2]) && temp.c.sh70.ut == 0)) || (/^440106$|^440164$|^440109$/.test(temp.c.city[1][2]) && temp.c.sh70.ts == 0)) temp.c.flag[5] = false;
        else if (temp.sf[1][2] == 3 && ((/^442203$|^441006$|^441005$|^441003$/.test(temp.c.city[3][2]) && temp.c.sh70.ut == 0)) || (/^440106$/.test(temp.c.city[3][2]) && temp.c.sh70.ts == 0)) temp.c.flag[5] = false;
    } if (temp.c.sh70.ts == -1 && temp.c.sh70.ut == -1);
    else if (temp.c.flag[5] && ((!(/^2$|^3$/.test(temp.sf[0][2]) || /^2$|^3$/.test(temp.sf[1][2])) && !temp.c.flag[7] && sh70_22)) || (temp.c.sh70.ts == 0 && !/^2$|^3$/.test(temp.sf[0][2]) && !/^2$|^3$/.test(temp.sf[1][2]))) {
                temp.c.flag[5] = false;
    } else if (temp.c.flag[5] && temp.c.sh70.ts == 0 && temp.c.sh70.ut == -1) info.add(0,"山手線内または都区内の最短経路に東海幹が含まれていないため、新幹線非経由扱いとします。");
    else if (temp.c.flag[5] && (temp.c.sh70.ut == 0 || temp.c.sh70.ts == 0)) info.add(0,"70条区間内等で、最短経路に新幹線が含まれていないため、新幹線非経由扱いとします。");
    if (sets.k160 && temp.c.sh70.sn != -1 && temp.c.sh70.sn > 9 && ((temp.c.sh70.sn < 12 && temp.sf[1][2] > 20) || (temp.c.sh70.sn > 11 && temp.sf[0][2] > 20))) {
        temp.c.kiro[0][0] -= 7.6;
        temp.c.kiro[4][0] -= 7.6;
        if (temp.c.sh70.sn == 10 || temp.c.sh70.sn == 12) temp.c.flag[5] = false;
        info.add(0,"大阪・西明石間在経由に補正");
    }         
    temp.c.t4 = Object.keys(temp.c.t3);
    for (let i = 0;i < temp.c.t4.length;i++) {
        if (((temp.sf[0][2] < 20 && temp.sf[0].length > 1 && Array.isArray(temp.c.t3[temp.c.t4[i]][7]) && (temp.c.t3[temp.c.t4[i]][7][0] == temp.sf[0][2] || (temp.c.t3[temp.c.t4[i]][7][0] == 3 && temp.sf[0][2] == 2)) && data5[temp.c.t3[temp.c.t4[i]][0]] < 3) || (temp.sf[1][2] < 20 && temp.sf[1].length > 1 && Array.isArray(temp.c.t3[temp.c.t4[i]][7]) && (temp.c.t3[temp.c.t4[i]][7][0] == temp.sf[1][2] || (temp.c.t3[temp.c.t4[i]][7][0] == 3 && temp.sf[1][2] == 2)) && data5[temp.c.t3[temp.c.t4[i]][0]] < 3)) && toku3.includes(temp.c.t3[temp.c.t4[i]][0])) {
            info.add(0,`特定都区市内重複注意(${temp.c.t3[temp.c.t4[i]][1]})`);
            continue;
        } if (data5[temp.c.t3[temp.c.t4[i]][0]] < 2) continue;
        temp.dup = true;
        info.add(0,`経路上に重複駅(△${temp.c.t3[temp.c.t4[i]][0]}/${temp.c.t3[temp.c.t4[i]][1]}駅)あり`);
    } 
    if (temp.c.sh70.keiyo != -1) {
        if ((temp.sf[0][2] == 2 && temp.c.city[0][2] == 431312) || (temp.sf[1][2] == 2 && temp.c.city[1][2] == 431312)) {
            if (!data3.some(e => /^431211$|^431218$|^431401$/.test(e[0]))) {
                info.add(2,"京葉線","総武線・外房線");
            }
        }
    } if (temp.c.sh69.hinka != -1) {
                if ((temp.sf[0][2] == 2 && temp.c.city[0][2] == 440164) || (temp.sf[1][2] == 2 && temp.c.city[1][2] == 440164)) {
                    if (!data3.some(e => /^441405$|^431218$|^440110$/.test(e[0]))) {
                       info.add(2,"品鶴線","東海道線");
                       temp.c.kiro[0][0] -= 2.9;
                       temp.c.kiro[2][0] -= 2.9;
                       if (data2[1].line == "ヒンカ") data2[1].hkana = "トウカ";
                       else if (data2.at(-2).line == "ヒンカ") data2[data2.length - 2].hkana = "トウカ";
                   }
                } else if ((temp.sf[0][2] == 4 && temp.c.city[0][2] == 440111) || (temp.sf[1][2] == 4 && temp.c.city[1][2] == 440111)) {
                    if (!data3.some(e => /^440109$|^440107$/.test(e[0]))) {
                       info.add(2,"品鶴線","東海道線");
                       temp.c.kiro[0][0] -= 2.9;
                       temp.c.kiro[2][0] -= 2.9;
                       if (data2[1].line == "ヒンカ") data2[1].hkana = "トウカ";
                       else if (data2.at(-2).line == "ヒンカ") data2[data2.length - 2].hkana = "トウカ";
                   }
                }
            } if (temp.c.sh69.kure != -1 && yano.m) {
                if ((temp.sf[0][2] == 9 && temp.c.city[0][2] == 801523) || (temp.sf[1][2] == 9 && temp.c.city[1][2] == 801523)) {
                    if (!data3.some(e => /^800666$|^800602$/.test(e[0]))) {
                       info.add(2,"呉線","山陽線");
                       temp.c.kiro[0][0] -= 22;
                       temp.c.kiro[4][0] -= 22;
                       if (data2[1].line == "クレ") data2[1].hkana = "サンヨ";
                       else if (data2.at(-2).line == "クレ") data2[data2.length - 2].hkana = "サンヨ";
                    }
                }
            }
    if (data2.length < 2);
    else if (Array.isArray(data2.at(-1).sta.at(-1)[7]) && temp.sf[1][2] == data2.at(-1).sta.at(-1)[7][0] && temp.sfcity[data2.at(-1).sta.at(-1)[7][0]] != data2.at(-1).sta.at(-1)[0]) {
        //console.log(273783)
        if (sta.shinka.some(e => e == data2.at(-1).line || e == data2.at(-2).line)) {
            for (let i8 = 0;i8 < sta.bk.length;i8++) {
                if (sta.bk[i8][0] == temp.sfcity[data2.at(-1).sta.at(-1)[7][0]] && data2.at(-1).sta[0][0] == sta.bk[i8][1]) temp.c.sfcity22 = 1;
                else if (sta.bk[i8][1] == temp.sfcity[data2.at(-1).sta.at(-1)[7][0]] && data2.at(-1).sta[0][0] == sta.bk[i8][0]) temp.c.sfcity22 = 0;
                if (temp.c.sfcity22 >= 0) {
                    if (data2.at(-2).sta.some(e => e[0] == sta.bk[i8][temp.c.sfcity22])) {
                        console.log("名古屋・尾張一宮・米原・岐阜羽島・名古屋のような経路が構成されているため発売不可・重複駅扱い");
                        info.add(0,`経路上に重複駅(△${data2.at(-1).sta.at(-1)[0]}/${data2.at(-1).sta.at(-1)[1]}駅)あり`);
                        temp.dup = true;
                    } break;
                }
            }
        }
    } else if (Array.isArray(data2[0].sta[0][7]) && temp.sf[0][2] == data2[0].sta[0][7][0] && temp.sfcity[data2[0].sta[0][7][0]] != data2[0].sta[0][0]) {
        //console.log(273784)
        if (sta.shinka.some(e => e == data2[0].line || e == data2[1].line)) {
            for (let i8 = 0;i8 < sta.bk.length;i8++) {
                if (sta.bk[i8][0] == temp.sfcity[data2[0].sta[0][7][0]] && data2[0].sta.at(-1)[0] == sta.bk[i8][1]) temp.c.sfcity22 = 1;
                else if (sta.bk[i8][1] == temp.sfcity[data2[0].sta[0][7][0]] && data2[0].sta.at(-1)[0] == sta.bk[i8][0]) temp.c.sfcity22 = 0;
                if (temp.c.sfcity22 >= 0) {
                    if (data2[1].sta.some(e => e[0] == sta.bk[i8][temp.c.sfcity22])) {
                        console.log("名古屋・尾張一宮・米原・岐阜羽島・名古屋のような経路が構成されているため発売不可・重複駅扱い");
                        info.add(0,`経路上に重複駅(△${data2[0].sta[0][0]}/${data2[0].sta[0][1]}駅)あり`);
                        temp.dup = true;
                        } break;
                }
            }
        }
    }
    temp.res = '';
    temp.i5 = '';
    for (let i = 1;i < temp.c.kiro.length;i++) if (temp.c.kiro[i][0] + temp.c.kiro[i][2] > 0) temp.i5 += i.toString();
    try {
        if (temp.c.rencomlim.length > 0) {
            temp.c.rencomlim = [...new Set(temp.c.rencomlim)];
            let rencomlim = temp.i5.split("").filter(e => !(temp.c.rencomlim.includes(e - 0)));
            //console.log(rencomlim);
            if (rencomlim.length > 0) {
                temp.dup = true;
                info.add(0,"連絡運輸会社外");
            }
        }
    } catch (e) {
        console.error(e);
    }
    if (temp.c.flag[1] && /2/.test(temp.i5) == false) temp.res = f.fare.kansen.honshu(temp.c.kiro[2][0] + temp.c.kiro[3][0],3,4);//東京山手線内(東京-品川間完結の場合のみ)
    //else if (temp.c.flag[3]) temp.res = f.fare.kansen.honshu(temp.c.kiro[2][0] + temp.c.kiro[3][0],2,3);//東京電車特定区間
    //else if (temp.c.flag[4]) temp.res = f.fare.kansen.honshu(temp.c.kiro[4][0] + temp.c.kiro[3][0],4,3);//大阪電車特定区間
    else if (temp.c.flag[4] && !temp.c.flag[1] && !temp.c.flag[3]) temp.res = f.fare.kansen.honshu(temp.c.kiro[4][0] + temp.c.kiro[3][0],4,3);//大阪電車特定区間
    else {
                //temp.c.kiro[0][0]を、1~6から合算するコードはここにあったけど移設
                if (/[156]/.test(temp.i5) == false) {  //本州のみの場合
                    if (/[2]/.test(temp.i5)) {
                        if (/[34]/.test(temp.i5)) {
                            if (temp.c.kiro[0][0] == 0) temp.res = f.fare.kansen.honshu(temp.c.kiro[0][1],4,2) +(f.fare.kansen.honshu(temp.c.kiro[2][1],2,2) - f.fare.kansen.honshu(temp.c.kiro[2][1],4,2));
                            else if (temp.c.kiro[0][1] > 0 && customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) <= 10) temp.res = f.fare.kansen.honshu(temp.c.kiro[0][0] + temp.c.kiro[0][1],4,1) + (f.fare.kansen.honshu(temp.c.kiro[2][0] + temp.c.kiro[2][1],2,1) - f.fare.kansen.honshu(temp.c.kiro[2][0] + temp.c.kiro[2][1],4,1));
                            else temp.res = f.fare.kansen.honshu(temp.c.kiro[0][0] + temp.c.kiro[0][2],4,1) + (f.fare.kansen.honshu(temp.c.kiro[2][0] + temp.c.kiro[2][2],2,1) - f.fare.kansen.honshu(temp.c.kiro[2][0] + temp.c.kiro[2][2],4,1));   
                            /*temp.res = 0;info.add(0,"加算運賃が不明のため計算不可");*/
                        } else if (temp.c.kiro[0][0] == 0) temp.res = f.fare.kansen.honshu(temp.c.kiro[0][1],2,2);
                        else if (temp.c.kiro[0][1] > 0 && customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) <= 10) temp.res = f.fare.kansen.honshu(customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]),2,2);
                        else temp.res = f.fare.kansen.honshu(temp.c.kiro[0][0] + temp.c.kiro[0][2],2,1);
                        info.add(0,"2026年改定後の運賃で計算");
                    } else {
                        if (temp.c.kiro[0][0] == 0) temp.res = f.fare.kansen.honshu(temp.c.kiro[0][1],3,2);//地方交通線のみだったら
                        else if (temp.c.kiro[0][1] > 0 && customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) <= 10) temp.res = f.fare.kansen.honshu(customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]),3,2);
                        else temp.res = f.fare.kansen.honshu(temp.c.kiro[0][0] + temp.c.kiro[0][2],3,1);
                        if (temp.c.flag[8]) {
                            for (let i = 0;i < tfaren.length;i++) {
                                if ((tfaren[i][0] == temp.c.sf[0][0] && tfaren[i][1] == temp.c.sf[1][0]) || (tfaren[i][1] == temp.c.sf[0][0] && tfaren[i][0] == temp.c.sf[1][0])) {
                                    info.add(0,"名古屋鉄道バリアフリー料金区間の特例運賃");
                                    if (Math.abs(temp.res - tfaren[i][2]) < 50) temp.res = tfaren[i][2] - 10;
                                    break;
                                }
                            } console.log("鉄道バリアフリー料金10円加算区間");
                            temp.res += 10;
                        }
                    }
                } else if (/[23456]/.test(temp.i5) == false){ //JR北海道のみ
                    if (temp.c.kiro[0][0] == 0) temp.res = f.fare.hokkaido(temp.c.kiro[0][1],2);
                    else temp.res = f.fare.hokkaido(temp.c.kiro[0][0] + temp.c.kiro[0][2],1);
                } else if (/[12346]/.test(temp.i5) == false){ //JR四国のみ
                    if (temp.c.kiro[0][0] == 0) temp.res = f.fare.shikoku(temp.c.kiro[0][1],temp.c.kiro[0][2],2);
                    else temp.res = f.fare.shikoku(temp.c.kiro[0][0] + temp.c.kiro[0][1],temp.c.kiro[0][0] + temp.c.kiro[0][2],1);
                } else if (/[12345]/.test(temp.i5) == false){ //JR九州のみ
                    if (temp.c.kiro[0][0] == 0) temp.res = f.fare.q(temp.c.kiro[0][1],temp.c.kiro[0][2],2);
                    else if (temp.c.kiro[0][1] == 0) temp.res = f.fare.q(temp.c.kiro[0][0] + temp.c.kiro[0][1],temp.c.kiro[0][0] + temp.c.kiro[0][2],1);
                    else temp.res = f.fare.q(temp.c.kiro[0][0] + temp.c.kiro[0][1],temp.c.kiro[0][0] + temp.c.kiro[0][2],3);
                } else {
                    if (temp.c.kiro[0][1] > 0 && customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) <= 10) temp.res = f.fare.kansen.honshu(customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]),3,2);
                    else temp.res = f.fare.kansen.honshu(temp.c.kiro[0][0] + temp.c.kiro[0][2],4,1);
                    if (/[2]/.test(temp.i5) == true) {
                        temp.res += (f.fare.kansen.honshu(temp.c.kiro[2][0] + temp.c.kiro[2][2],2,1) - f.fare.kansen.honshu(temp.c.kiro[2][0] + temp.c.kiro[2][2],4,1));
                        info.add(0,"2026年改定後の運賃で計算");
                    } if (/[1]/.test(temp.i5) == true) temp.res += f.fare.kasan(temp.c.kiro[1][0] + temp.c.kiro[1][2],1);
                    if (/[5]/.test(temp.i5)) {
                        info.add(3,"児島","宇多津",110);
                        temp.res += f.fare.kasan(temp.c.kiro[5][0] + temp.c.kiro[5][2],5);
                    }
                    if (/[6]/.test(temp.i5)) temp.res += f.fare.kasan(temp.c.kiro[6][0] + temp.c.kiro[6][2],6);
                }
            } if (temp.c.flag[6]) { //JR東日本線BRTを含むなら
        if ((data2[0].line == "2200" || data2[data2.length - 1].line == "2200") == false || data2.length == 1);//通過連絡運輸の場合とBRT線単独の場合乗継割引非適用
        else {
            temp.res -= 100;
            for (let i = 0;i < data3.length;i++) {
                //苦竹、小鶴新田、長町、北仙台、鳴子温泉、白石蔵王、水沢江刺、山ノ目
                if (/231604|231630|231034|231501|231313|231083|211081|211006/.test(data3[i][0])) {
                    temp.res += 100;
                    break;
                } else if (i !== 0){
                    if ((data3[i][0] == 211104 && data3[i - 1][0] == 211005) || (data3[i - 1][0] == 211104 && data3[i][0] == 211005) || (data3[i][0] == 231035 && data3[i - 1][0] == 231304) || (data3[i - 1][0] == 231035 && data3[i][0] == 231304) || (data3[i][0] == 231084 && data3[i - 1][0] == 211005) || (data3[i - 1][0] == 231084 && data3[i][0] == 211005)) {
                        temp.res += 100;
                        break;
                    }
                }
            }
        }
    } else {
        for (let i = 0;i < tfare.length;i++) {
            if ((tfare[i][0] == temp.c.sf[0][0] && tfare[i][1] == temp.c.sf[1][0]) || (tfare[i][1] == temp.c.sf[0][0] && tfare[i][0] == temp.c.sf[1][0])) {
                if ((tfare[i][3] == 0 && customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) == tfare[i][4]) || tfare[i][3] == data2.length) {
                    temp.res = tfare[i][2];
                    info.add(0,"特定運賃適用");
                } break;
            }
        }
    } if (temp.sf[0][0] == 131431 || temp.sf[1][0] == 131431) {
        temp.res += 20;
        info.add(3,'南千歳','新千歳空港',20);
    } if ((temp.sf[0][0] == 622601 && temp.sf[1][0] == 622602) || (temp.sf[0][0] == 622602 && temp.sf[1][0] == 622601)) {
        temp.res += 170;
        info.add(3,"りんくうタウン","関西空港",170);
    } else if (temp.sf[0][0] == 622601 || temp.sf[1][0] == 622601) {
        temp.res += 160;
        info.add(3,"日根野","りんくうタウン",160);
    } else if (temp.sf[0][0] == 622602 || temp.sf[1][0] == 622602) {
        temp.res += 220;
        info.add(3,"日根野","関西空港",220);
    } if (temp.sf[0][0] == 942201 || temp.sf[1][0] == 942201) {
        temp.res += 130;
        info.add(3,"田吉","宮崎空港",130);
    } if ((temp.sf[0][0] == 651304 && data2[0].sta[1][0] == 701410) || (temp.sf[1][0] == 651304 && data2.at(-1).sta.at(-2)[0] == 701410)) {
        temp.res += 110;//児島発着で瀬戸大橋を通過する場合、JR西日本と跨らないため加算運賃が加算されない不具合を修正するため
        info.add(3,"児島","宇多津",110);
    }
    temp.sres = [0,0]; //[キロ、金額]
    temp.srw = [0,0];
    if (ptype == 2) temp.i16 = false;
    temp.i12 = 0;
    temp.i23 = [0,0,0,0,0,0,0,0,0,0,0];//["6201の割引","6204の割引","6542の割引（近鉄鶴橋接続）","4551の割引（鹿島神宮接続）","9508","4666","4617","4637","6208","4559","4608"]
    temp.i24 = ["6201","6204","6542","4551","9508","4666","4617","4637","6208","4559","4608"];
    if (data2.length == 2 && ((data2[0].line == "ナナオ" && data2[1].line == "6201" && /7821501|7821505/.test(data2[1].sta[data2[1].sta.length - 1][0])) || (data2[0].line == "6201" && data2[1].line == "ナナオ" && /7821501|7821505/.test(data2[0].sta[0][0])))) {
        if (data2[1].line == "6201") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
        else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
        if (temp.i22 <= 6) temp.i23[0] = 80;
        else if (temp.i22 <= 10) temp.i23[0] = 50;
        else if (temp.i22 <= 12) temp.i23[0] = 30;
        info.add(0,`IRいしかわ鉄道と七尾線との乗継割引により大人${temp.i23[0]}円引`);
    } else if (data2.length == 2 && ((data2[0].sta[0][0] == 7821504 && data2[1].sta[data2[1].sta.length - 1][0] == 7831605) || ((data2[0].sta[0][0] == 7831605 && data2[1].sta[data2[1].sta.length - 1][0] == 7821504)))) {
        [temp.i23[0],temp.i23[1]] = [50,40];
        info.add(0,`IRとあいの風との乗継割引により大人${(temp.i23[0] + temp.i23[1])}円引`);
    } else if (data2.length == 2 && ((data2[0].sta[0][0] == 7831609 && /ヒミ|シヨウ/.test(data2[1].line)) || (data2[1].sta[data2[1].sta.length - 1][0] == 7831609 && /ヒミ|シヨウ/.test(data2[0].line)) || (data2[0].sta[0][0] == 7831605 && /タカヤ/.test(data2[1].line)) || (data2[1].sta[data2[1].sta.length - 1][0] == 7831605 && /タカヤ/.test(data2[0].line)))) {
        if (data2[0].line == "6204") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
        else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
        if (temp.i22 <= 10) {
            temp.i23[1] = 10;
            info.add(0,`あいの風と氷見/城端/高山線との乗継割引により大人${temp.i23[1]}円引`);
        }
    } else if (data2.length == 2 && ((data2[0].line == "オオサ1" && data2[1].line == "6542" && data2[1].sta.length > 1) || (data2[0].line == "6542" && data2[1].line == "オオサ1" && data2[0].sta.length > 1))) { //近鉄線・鶴橋接続の乗継割引
        if (data2[1].line == "6542") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
        else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
        if (customround(temp.c.kiro[0][0]) <= 3 && temp.i22 <= 3)  {
            temp.i23[2] = 10;
            temp.res -= 10;
            info.add(0,"近鉄線鶴橋接続・乗継割引／大人20円引");
        }
    } else if (data2.length == 2 && ((data2[0].sta[0][0] == 6271213 && data2.at(-1).sta.at(-1)[0] == 430404) || (data2[0].sta[0][0] == 430404 && data2.at(-1).sta.at(-1)[0] == 6271213))) {
        temp.i23[3] = 50;
        info.add(0,"鹿島スタ接続荒野台・鹿島神宮間大人50円引");
    } else if (data2.length == 2 && ((data2[0].line == "チクヒ2" && data2[1].line == "9508" && data2[1].sta.length > 1) || (data2[0].line == "9508" && data2[1].line == "チクヒ2" && data2[0].sta.length > 1))) { //姪浜接続の乗継割引
        if (data2[1].line == "9508") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
        else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
        if (customround(temp.c.kiro[0][0]) <= 10 && temp.i22 <= 7)  {
            temp.i23[4] = 10;
            temp.res -= 10;
            info.add(0,"姪浜接続・乗継割引／大人20円引");
        }
    } else if (data2.length == 2 && ((data2[1].line == "4666" && data2[1].sta.length > 1) || (data2[0].line == "4666" && data2[0].sta.length > 1))) { //品川接続の乗継割引
        if (data2[1].line == "4666") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
        else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
        if (customround(temp.c.kiro[0][0]) <= 3 && temp.i22 <= 3)  {
            temp.i23[5] = 10;
            info.add(0,"品川接続・乗継割引／大人10円引");
        }
    } else if (data2.length == 2 && ((data2[1].line == "4608" && data2[1].sta.length > 1) || (data2[0].line == "4608" && data2[0].sta.length > 1))) { //東京メトロ東西線の乗継割引
        if (data2[1].line == "4608") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
        else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
        if (((data2[1].line == "4608" && data2[0].sta.at(-1)[0] == 431211 && /^431212$|^431248$|^431213$/.test(data2[0].sta[0][0])) || (data2[0].line == "4608" && data2[1].sta[0][0] == 431211 && /^431212$|^431248$|^431213$/.test(data2[1].sta.at(-1)[0]))) && temp.i22 <= 6) {
                    //temp.i23[10] = 10;
                    //temp.res -= 10;
　　　　　　　　　　temp.srw = [20,10];
                    info.add(0,"西船橋接続・乗継割引／大人20円引");
                } else if (((data2[1].line == "4608" && data2[0].sta.at(-1)[0] == 431211 && /^431210$|^432603$/.test(data2[0].sta[0][0])) || (data2[0].line == "4608" && data2[1].sta[0][0] == 431211 && /^431210$|^432603$/.test(data2[1].sta.at(-1)[0]))) && temp.i22 <= 6) {
                    //temp.i23[10] = 10;
        　　　　　　temp.srw = [10,10];
                    info.add(0,"西船橋接続・乗継割引／大人10円引");
                } else if (((data2[1].line == "4608" && data2[0].sta.at(-1)[0] == 440512 && /^44051[3-8]$/.test(data2[0].sta[0][0])) || (data2[0].line == "4608" && data2[1].sta[0][0] == 440512 && /^44051[3-8]$/.test(data2[1].sta.at(-1)[0]))) && temp.i22 <= 4) {
                    //temp.i23[10] = 10;
                    //temp.res -= 10;
                    temp.srw = [20,10];
                    info.add(0,"中野接続・乗継割引／大人20円引");
                }
    } else if (data2.length == 2 && ((data2[1].line == "4617" && data2[1].sta.length > 1) || (data2[0].line == "4617" && data2[0].sta.length > 1))) { //北千住の乗継割引
        let ps2 = (data2[1].line == "4617") ? 0 : 1;
        if (data2[1].line == "4617") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
        else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
        if (data2[ps2].sta.some(e => e[0] == 441102)); //南千住を通過する場合は対象外
        else if (data2[ps2].sta[(ps2 == 0) ? data2[ps2].sta.length - 1 : 0][0] == 441104) {
            if (customround(temp.c.kiro[0][0]) <= 3 && temp.i22 <= 3) {
                temp.res -= 10;　//多分JR区間だけ10円引
                info.add(0,"綾瀬接続・乗継割引／大人10円引");
            }
        } else if (data2[ps2].sta[(ps2 == 0) ? data2[ps2].sta.length - 1 : 0][0] == 441103 && customround(temp.c.kiro[0][0]) <= 10 && temp.i22 <= 5)  {
            temp.i23[6] = 10;
            temp.res -= 10;
            info.add(0,"北千住接続・乗継割引／大人20円引");
        }
    } else if (data2.length == 2 && ((data2[1].line == "4637" && data2[1].sta.length > 1 && /^6411101$|^6411119$/.test(data2[1].sta[0][0]))) || (data2[0].line == "4637" && data2[0].sta.length > 1 && /^6411101$|^6411119$/.test(data2[0].sta.at(-1)[0]))) { //小田急新宿または登戸接続の乗継割引
        if (data2[1].line == "4637") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
        else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
        if (customround(temp.c.kiro[0][0]) <= 3 && temp.i22 <= 4)  {
            temp.i23[7] = 10;
            info.add(0,"新宿または登戸接続・乗継割引／大人10円引");
        }
    } else if (data2.length == 2 && ((data2[1].line == "6208" && data2[1].sta.length > 1 && data2[1].sta[0][0] == 7811731) || (data2[0].line == "6208" && data2[0].sta.length > 1 && data2[0].sta.at(-1)[0] == 7811731))) {
                if (data2[1].line == "6208") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
                else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
                let bf = temp.res;
                if (temp.i22 <= 18 && customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) <= 10)  {
                    if (temp.i22 <= 8 || (temp.i22 > 9 && temp.i22 <= 11)) temp.i23[8] = 70;
                    else if (temp.i22 <= 9 || (11 < temp.i22 && temp.i22 <= 12)) temp.i23[8] = 50;
                    else if (12 < temp.i22) temp.i23[8] = 30; 

                    if (customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) <= 8) {
                       temp.res -= 70;
                    } else if (customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) <= 10) {
                       temp.res -= 50;
                    }
                }
                if (bf == temp.res && temp.i23[8] == 0) {
                    if (customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) <= 25 && temp.i22 <= 5)  {
                        temp.i23[8] = 70;
                        info.add(0,"花堂接続・乗継割引／大人70円引");
                    }
                } else if (Math.abs(temp.res - bf) + temp.i23[8] != 0) {
                    info.add(0,`花堂接続・乗継割引／大人${Math.abs(temp.res - bf) + temp.i23[8]}円引`);
                }
            } else if (data2.length == 2 && ((data2[1].line == "4559" && data2[1].sta.length > 1 && /^6312401$|6312440$|^6312449$|^6311407$/.test(data2[1].sta[0][0])) || (data2[0].line == "4559" && data2[0].sta.length > 1 && /^6312401$|6312440$|^6312449$|^6311407$/.test(data2[0].sta.at(-1)[0])))) { //東武鉄道の乗継割引
        if (data2[1].line == "4559") temp.i22 = Math.ceil(customround(Math.abs(data2[1].sta[0][4] - data2[1].sta[data2[1].sta.length - 1][4])));
        else temp.i22 = Math.ceil(customround(Math.abs(data2[0].sta[data2[0].sta.length - 1][4] - data2[0].sta[0][4])));
        if (customround(temp.c.kiro[0][0]) <= 3 && temp.i22 <= 4)  {
            temp.i23[9] = 10;
            info.add(0,"東武鉄道・乗継割引／大人10円引");
        }
    }
    calc3();
    if (!isNaN(Number(data2[0].line))) [temp.sf[0][0],temp.sf[0][1]] = [data2[0].sta[0][0],data2[0].sta[0][1]];
    if (temp.sf[1][2] < 20 && isNaN(data2.at(-1).line) == false) temp.sf[1] = [data2.at(-1).sta.at(-1)[0],data2.at(-1).sta.at(-1)[1],99];
    if (data2.length == 1);
    else if (data2[0].line == "6067") temp.sf[0][0] = Number(((data2[0].sta.at(-1)[0] == 541307) ? "6068" : (data2[0].sta.at(-1)[0] == 611215) ? "6069" : "6067") + ((temp.c.skiro[0][1] >= 1000) ? "999" : temp.c.skiro[0][1]).toString());
    else if (data2.at(-1).line == "6067") temp.sf[1][0] = Number(((data2.at(-1).sta[0][0] == 541307) ? "6068" : (data2.at(-1).sta[0][0] == 611215) ? "6069" : "6067") + ((temp.c.skiro.at(-1)[1] >= 1000) ? "999" : temp.c.skiro.at(-1)[1]).toString());
    if (gakunyu.tf) { //金額入力関連の反映
        gakunyu.f.d();
        temp.res += gakunyu.d[1];
        temp.sf[1] = [gakunyu.d[3],gakunyu.d[2]];
        temp.sres[0] = customround(temp.sres[0] + gakunyu.d[0]);
        temp.sres[1] = temp.sres[1] + gakunyu.d[1];
    } return temp.res;
} function pts (value) {
    if (value == 1 || value == 10 || value == 11 || value == 12 || value == 13) return true;
    else return false;
} function calc3 () {
    temp.sres2 = 0;
    for (let i = 0;i < temp.c.skiro.length;i++) temp.sres2 += Math.ceil(customround(temp.c.skiro[i][0]));
    temp.sres3 = customround(temp.sres2 + temp.c.kiro[0][0] + temp.c.kiro[0][1]);
    if (temp.c.skiro.length > 2) {
        if (temp.c.skiro.some(e => e[2] == "2581"));
        else {
            info.add(0,"連絡会社線は原則1社線（一部2社線）までです。");
            temp.dup = true;
        }
    } else if (temp.c.skiro.length == 2) {
        if ("otsh" in sta.skana[sta.skana2?.[temp.c.skiro[0][2]]?.code ?? temp.c.skiro[0][2]] && sta.skana[sta.skana2?.[temp.c.skiro[0][2]]?.code ?? temp.c.skiro[0][2]].otsh.includes(temp.c.skiro[1][2])); 
        else {
            info.add(0,"連絡運輸社線外です。");
            temp.dup = true;
        }
    } temp.c.skiro2 = (temp.c.skiro.length > 0) ? [temp.sres[0]] : [];
    [temp.sres4,temp.sres5] = [0,0]; //JRと合算してから割り引く場合
    for (let i = 0;i < temp.c.skiro.length;i++) {
        temp.sres[0] += temp.c.skiro[i][0];
        temp.i25 = temp.i24.indexOf(temp.c.skiro[i][2]);
        if (temp.i25 != -1) temp.c.skiro[i][1] -= temp.i23[temp.i25]; //temp.i23は乗継割引関連
        if (ptype == 1 && temp.c.skiro[i][2] == "2200") temp.sres[1] += Math.floor(temp.c.skiro[i][1] / 20) * 10;
        else if (ptype == 10 && temp.c.skiro[i][2] == "2200") {
            temp.sres[1] += Math.floor((Math.floor(temp.c.skiro[i][1] / 20) * 10) * 0.6 / 10) * 10;
            temp.i12 = Math.floor(temp.c.skiro[i][1] / 20) * 10 - Math.floor((Math.floor(temp.c.skiro[i][1] / 20) * 10) * 0.6 / 10) * 10;
        } else if (temp.c.skiro[i][2] == "9200") {
            if (data2.length == 1 && (ptype == 7 || ptype == 8)) {
                if (ptype == 7) temp.sres[1] += Math.floor(temp.c.skiro[i][1] / 20) * 10;
                else if (ptype == 8) temp.sres[1] += Math.floor(Math.floor(temp.c.skiro[i][1] / 20) * 10/ 20) * 10;
                info.add(0,"BRT線内単独/障割適用")
            } else if (ptype == 8 && temp.sres3 > 100) temp.sres[1] += Math.floor(Math.floor(temp.c.skiro[i][1] / 20) * 10/ 20) * 10 - ((data2.length > 1) ? 20 : 0);
            else if ((ptype == 1 || ptype == 8 || ptype == 10 || ptype == 11 || ptype == 12 || ptype == 13) || (ptype == 7 && temp.sres3 > 100)) temp.sres[1] += Math.floor(temp.c.skiro[i][1] / 20) * 10 - ((data2.length > 1) ? 50 : 0);
            else temp.sres[1] += temp.c.skiro[i][1] - ((data2.length > 1) ? 100 : 0);
            if (data2.length > 1) info.add(0,"乗継割引/大人100円引")
        } else if ((ptype == 1 || ptype == 10 || ptype == 11 || ptype == 12 || ptype == 13) && temp.c.skiro[i][2] == "6067") {
            temp.sres4 = customround(temp.c.skiro[i][1]);
            temp.sres5 = customround(temp.sres4 / 2);
            temp.sres[1] += temp.sres5;
        } 
        else if (ptype == 1 || ptype == 10 || ptype == 11 || ptype == 12 || ptype == 13) {
            if (temp.c.skiro[i][2] == "6201") temp.sres[1] += Math.floor(temp.c.skiro[i][1] / 20) * 10;//IRいしかわ鉄道の場合、端数切り捨て
            else temp.sres[1] += Math.round(temp.c.skiro[i][1] / 20) * 10;
        } else if (ptype == 2 && temp.c.skiro[i][2] == "2200" && customround(temp.c.skiro[i][0] + temp.c.kiro[0][0] + temp.c.kiro[0][1]) > 100) {
            temp.sres[1] += Math.floor(temp.c.skiro[i][1] * 0.8 / 10) * 10;
            temp.i16 = true;
        } else if (ptype == 2 && customround(temp.c.skiro[i][0]) > 100 && temp.c.skiro[i][2] != "9620") temp.sres[1] += Math.ceil(temp.c.skiro[i][1] * 0.8 / 10) * 10;
        else if (ptype == 3 && temp.c.skiro[i][2] == "2200") {
            temp.sres[1] += Math.floor(temp.c.skiro[i][1] * 0.6 / 10) * 10;
            temp.i12 = temp.c.skiro[i][1] - Math.floor(temp.c.skiro[i][1] * 0.6 / 10) * 10;
        } else if (ptype == 7 && temp.sres3 > 100) { //障害者割引(大人)の場合
            if (temp.c.skiro[i][2] == "6067") {
                temp.sres4 = customround(temp.c.skiro[i][1]);
                temp.sres5 = customround(temp.sres4 / 2);
                temp.sres[1] += temp.sres5;
            } else if (temp.c.skiro[i][2] == "6201") temp.sres[1] += Math.floor(temp.c.skiro[i][1] / 20) * 10;//IRいしかわ鉄道の場合、端数切り捨て
            else temp.sres[1] += Math.round(temp.c.skiro[i][1] / 20) * 10;//それ以外の場合、端数切り上げ
        } else if (ptype == 7 && data2.length == temp.c.skiro.length && /^2501$|^2504$|^2590$|^3711$|^4586$|^4719$|^5510$|^5555$|^5557$|^5566$|^5570$|^5572$|^5578$|^5579$|^6185$|^6201$|^6204$|^6208$|^7551$|^7553$|^9508$|^9520$|^9522$|^9620$|^9581$/.test(data2[0].line)) {
            temp.sres[1] += Math.round(temp.c.skiro[i][1] / 20) * 10;
            if (data2[0].line == "6185" && temp.sres[1] < 210) temp.sres[1] = 210;
            info.add(0,"社線単独/障割適用");
        }
        else if (ptype == 8) { //障害者割引(小児)の場合
            if (temp.sres3 > 100) {
                if (temp.c.skiro[i][2] == "6201") temp.sres[1] += Math.floor(Math.floor(temp.c.skiro[i][1] / 20) * 10/ 20) * 10;//IRいしかわ鉄道の場合、端数切り捨て
                else temp.sres[1] += Math.round(Math.round(temp.c.skiro[i][1] / 20) * 10 / 20) * 10;//それ以外の場合、端数切り上げ
            } else {
                if (temp.c.skiro[i][2] == "6067") {
                    temp.sres4 = customround(temp.c.skiro[i][1]);
                    temp.sres5 = customround(temp.sres4 / 4);
                    temp.sres[1] += temp.sres5;
                } else if (temp.c.skiro[i][2] == "6201" || temp.c.skiro[i][2] == "2200") temp.sres[1] += Math.floor(temp.c.skiro[i][1] / 20) * 10;//IRいしかわ鉄道の場合、端数切り捨て
                else if (data2.length == temp.c.skiro.length && /^2501$|^2504$|^2590$|^3711$|^4586$|^4719$|^5510$|^5555$|^5557$|^5566$|^5570$|^5572$|^5578$|^5579$|^6185$|^6201$|^6204$|^6208$|^7551$|^7553$|^9508$|^9520$|^9522$|^9620$|^9581$/.test(data2[0].line)) {
                    temp.sres[1] += Math.round(Math.round(temp.c.skiro[i][1] / 20) * 10 / 20) * 10;
                    if (data2[0].line == "6185" && temp.sres[1] < 210) temp.sres[1] = 110;
                    info.add(0,"社線単独/小児障割適用");
                } else temp.sres[1] += Math.round(temp.c.skiro[i][1] / 20) * 10;
            }
        } else temp.sres[1] += temp.c.skiro[i][1];
        temp.c.skiro2.splice(temp.c.skiro2.length - 1,1,temp.sres[1] - temp.c.skiro2.at(-1),temp.sres[1]);
    } if (temp.c.skiro2.length > 1) temp.c.skiro2.pop();
    if (temp.sres5 > 0) temp.sres[1] -= temp.sres5;
    if (temp.srw[0] > 0) temp.sres[1] -= (/^1$|^10$|^11$|^12$|^13$/.test(ptype)) ? temp.srw[1] : temp.srw[0];
    if (ptype == 2 && (customround(temp.c.kiro[0][0] + temp.c.kiro[0][1]) > 100 || temp.i16)) {
        temp.res = Math.floor(temp.res * 0.8 / 10) * 10 + temp.sres[1];
        info.add(0,"JR線学割2割引適用");
    } else if (ptype == 1) temp.res = Math.floor((temp.res + temp.sres4) / 20) * 10 + temp.sres[1];
    else if (ptype == 3 || ptype == 10) {
        if (/[13456]/.test(temp.i5) == false && (temp.c.skiro == 0 || (temp.c.skiro.every(e => ekabusha.includes(e[2])) &&  !(!isNaN(Number(data2[0].line)) && !isNaN(Number(data2.at(-1).line)))))/* && (isNaN(Number(data2[0].line)) || data2[0].line == "2200") && (isNaN(Number(data2[data2.length - 1].line)) || data2[data2.length - 1].line == "2200")*/) {
            if (ptype == 10) temp.res = Math.floor((Math.floor(temp.res / 20) * 10) * 0.6 / 10) * 10 + temp.sres[1];
            else temp.res = Math.floor(temp.res * 0.6 / 10) * 10 + temp.sres[1];
            info.add(0,"JR東日本株優4割引適用");
        } else {
            info.add(0,"JR東日本以外のJR線に跨がっている等のため株優適用不可");
            if (ptype == 10) temp.res = Math.floor(temp.res / 20) * 10 + temp.sres[1] + temp.i12;
            else temp.res += temp.sres[1] + temp.i12;
        }
    } else if (ptype == 4 || ptype == 11) {
        if (/[12456]/.test(temp.i5) == false && (temp.c.skiro.length < 1 || (temp.c.skiro.length == 1 && temp.c.skiro[0][2] == "5557" && isNaN(Number(data2[0].line)) && isNaN(Number(data2[data2.length - 1].line)))) /* && isNaN(Number(data2[0].line)) && isNaN(Number(data2[data2.length - 1].line))*/) {
            if (ptype == 11) temp.res = Math.floor((Math.floor(temp.res / 20) * 10) * 0.8 / 10) * 10 + temp.sres[1];
            else temp.res = Math.floor(temp.res * 0.8 / 10) * 10 + temp.sres[1];
            info.add(0,"JR東海株優2割引適用");
        } else {
            if (temp.c.skiro.length > 0 && !(temp.c.skiro.length == 1 && temp.c.skiro[0][2] == "5557" && isNaN(Number(data2[0].line)) && isNaN(Number(data2[data2.length - 1].line)))) info.add(0,"JR東海の株優で社線を組み込めるのは、伊勢鉄道を通過する場合に限るため、株優適用不可");
            if (/[12456]/.test(temp.i5)) info.add(0,"JR東海以外のJR線に跨っているため、株優適用不可");
            if (ptype == 11) temp.res = Math.floor(temp.res / 20) * 10 + temp.sres[1];
            else temp.res += temp.sres[1];
        }
    } else if (ptype == 5 || ptype == 12) {
        if (/[12456]/.test(temp.i5) == false && (temp.c.skiro.length < 1 || (temp.c.skiro.length == 1 && temp.c.skiro[0][2] == "5557" && isNaN(Number(data2[0].line)) && isNaN(Number(data2[data2.length - 1].line)))) /* && isNaN(Number(data2[0].line)) && isNaN(Number(data2[data2.length - 1].line))*/) {
            if (ptype == 12) temp.res = Math.floor((Math.floor(temp.res / 20) * 10) * 0.9 / 10) * 10 + temp.sres[1];
            else temp.res = Math.floor(temp.res * 0.9 / 10) * 10 + temp.sres[1];
            info.add(0,"JR東海株優1割引適用");
        } else {
            if (temp.c.skiro.length > 0 && !(temp.c.skiro.length == 1 && temp.c.skiro[0][2] == "5557" && isNaN(Number(data2[0].line)) && isNaN(Number(data2[data2.length - 1].line)))) info.add(0,"JR東海の株優で社線を組み込めるのは、伊勢鉄道を通過する場合に限るため、株優適用不可");
            if (/[12456]/.test(temp.i5)) info.add(0,"JR東海以外のJR線に跨っているため、株優適用不可");
            //info.add(0,"JR東海以外のJR線に跨がっているため<br>または発着駅が社線の駅であるため株割適用不可");
            if (ptype == 12) temp.res = Math.floor(temp.res / 20) * 10 + temp.sres[1];
            else temp.res += temp.sres[1];
        }
    } else if (ptype == 6 || ptype == 13) {
        if (/[12356]/.test(temp.i5) == false && isNaN(Number(data2[0].line)) && isNaN(Number(data2[data2.length - 1].line))) {
            if (ptype == 13) temp.res = Math.floor((Math.floor(temp.res / 20) * 10) * 0.5 / 10) * 10 + temp.sres[1];
            else temp.res = Math.floor(temp.res * 0.5 / 10) * 10 + temp.sres[1];
            info.add(0,"JR西日本株優5割引適用");
        } else {
            info.add(0,"JR西日本以外のJR線に跨がっているため<br>または発着駅が社線の駅であるため株割適用不可");
            if (ptype == 13) temp.res = Math.floor(temp.res / 20) * 10 + temp.sres[1];
            else temp.res += temp.sres[1];
        }
    } else if (ptype == 7 && temp.sres3 > 100) {
        info.add(0,"障害者割引適用");
        temp.res = Math.floor((temp.res + temp.sres4) * 0.5 / 10) * 10 + temp.sres[1];
    } else if (ptype == 8) {
        if (temp.sres3 > 100) {
            info.add(0,"障害者割引/小児で計算");
            temp.res = Math.floor(Math.floor((temp.res + temp.sres4) * 0.5 / 10) * 10 * 0.5 / 10) * 10 + temp.sres[1];
        } else temp.res = Math.floor(temp.res / 20) * 10 + temp.sres[1];
    } else temp.res += temp.sres[1];
    if (temp.sres5 > 0) temp.sres[1] += temp.sres5;
    return temp.res;
} function k70 (i,i2) {
    temp.i8 = false;
    temp.i3_2 = temp.i3;
    if ((data2[i].sta[i2][6] == undefined && i < data2.length - 1) || (i2 == data2[i].sta.length - 1 && i < data2.length - 1)) {
        temp.i4 = [data2[i].sta[i2 - 1][6].numtoarr(),data2[i + 1].sta[0][6].numtoarr()];
        if (!isNaN(Number(data2[i + 1].line))) temp.i4[1][0] = 9; //次が社線ならとりあえず９に書き換える
        i2 = data2[i].sta.length - 1;
        if (temp.i4[0][1] == 3) temp.i4[1][1] = 3;
        else if (temp.i4[0][1] == 2) temp.i4[1][1] = 2;
        else if (/[16]/.test(temp.i4[0][0]) == true && /[16]/.test(temp.i4[1][0]) == false) temp.i3 = 0;
    } else if (i2 == 0 && i > 0 && i != data2.length - 1) {
        if (!isNaN(Number(data2[i - 1].line))) return 0;//私鉄のとき蹴る
        if (data2[i - 1].sta.length > 1) temp.i4 = [data2[i - 1].sta[data2[i - 1].sta.length - 2][6].numtoarr(),data2[i].sta[i2][6].numtoarr()];
    } else if (i2 < data2[i].sta.length - 1 && i2 - 1 >= 0) temp.i4 = [data2[i].sta[i2 - 1][6].numtoarr(),data2[i].sta[i2][6].numtoarr()];
    else temp.i8 = true;
    //console.log(temp.i4,temp.i3,6756);
    if (temp.i8) return 0;
    if (data2[temp.i33[0]].sta.length - 1 == temp.i33[1] && i == temp.i33[0] + 1 && i2 == 0) return 0;
    temp.i33 = [i,i2];
    let i11 = 0;
    if (/[16]/.test(temp.i4[0][0]) == false && /[16]/.test(temp.i4[1][0]) == true) {
        //console.log(i,i2,temp.i3,1487,JSON.parse(JSON.stringify(temp.c.kiro)));
        temp.c.k70.push([[,[]],[,[]],[],void 0]);
        i11 = temp.c.k70.length - 1;
        temp.c.k70h++;
        temp.c.k70[i11][0][0] = data2[i].sta[i2][0];
        temp.c.k70[i11][0][1] = JSON.parse(JSON.stringify(temp.c.kiro));
        if (temp.i4[0][2] == 1) {
            temp.c.k70[i11][0][1][temp.i4[1][1]][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
            temp.c.k70[i11][0][1][0][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
            temp.c.k70[i11][0][1][temp.i4[1][1]][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
            temp.c.k70[i11][0][1][0][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
        } else {
            temp.c.k70[i11][0][1][temp.i4[1][1]][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
            temp.c.k70[i11][0][1][0][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
        }
    } else if (/[16]/.test(temp.i4[0][0]) == true && /[16]/.test(temp.i4[1][0]) == false) {
        //console.log(i,i2,temp.i3,1488,JSON.parse(JSON.stringify(temp.c.kiro)));
        if (temp.c.k70.length == 0) {
            temp.c.k70.push([[,[]],[,[]],[],void 0]);
            temp.c.k70h = 99;//70条区間発のため、70条区間を補正しない。そのため99回通過した扱いにする。→やっぱりちゃんと計算するように変更したい。
        } else i11 = temp.c.k70.length - 1;
        if (data2[i].line == "ケイヨ" && data2[i].sta[i2][0] == 431203 && i > 0 && data2[i].sta[0][0] == 440101 && data2[i].sta[1][0] != 441201 && temp.c.k70[1][0] == 440101); //東京・蘇我間で補正され441201（新日本橋）を通過する場合は、70条区間に関する判定を実施
        else {
            /*if (temp.c.k70[0][0] == void 0) temp.c.k70[2] = 99;//70条区間発のため、70条区間を補正しない。そのため99回通過した扱いにする。→やっぱりちゃんと計算するように変更したい。
            else */temp.c.k70h++;
        } temp.c.k70[i11][1][0] = data2[i].sta[i2][0];
        temp.c.k70[i11][1][1] = JSON.parse(JSON.stringify(temp.c.kiro));
        if (temp.i4[0][2] == 1) {
            temp.c.k70[i11][1][1][temp.i4[1][1]][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
            temp.c.k70[i11][1][1][0][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
            temp.c.k70[i11][1][1][temp.i4[1][1]][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
            temp.c.k70[i11][1][1][0][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
        } else {
            temp.c.k70[i11][1][1][temp.i4[1][1]][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
            temp.c.k70[i11][1][1][0][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
        }
    }
    temp.i3 = temp.i3_2;
    return 0;
} function fcity (i,i2) {
    if (((data2[i].sta[i2 - 1][7] === undefined || data2[i].sta[i2 - 1][7] === false) && (data2[i].sta[i2][7] === undefined || data2[i].sta[i2][7] === false)) || (((data2[i].sta[i2 - 1][7] === undefined && data2[i].sta[i2 - 1][7] === false) == false && (data2[i].sta[i2][7] === undefined || data2[i].sta[i2][7] === false) == false) && (data2[i].sta[i2][7][0] == data2[i].sta[i2 - 1][7][0]))); //コードを実行しない
    else {
        //console.log(data2[i].sta[i2 - 1][7],data2[i].sta[i2][7],temp.c.city[0][0][0],data2[i].sta[i2 - 1][7][0]);
        if (((data2[i].sta[i2][7] === undefined || data2[i].sta[i2][7] === false) && !(data2[i].sta[i2 - 1][7] === undefined || !data2[i].sta[i2 - 1][7])) || ((data2[i].sta[i2 - 1][7] !== undefined && data2[i].sta[i2 - 1][7] !== false && data2[i].sta[i2][7] !== undefined && data2[i].sta[i2 - 1][7] !== false) && (data2[i].sta[i2 - 1][7][0] != data2[i].sta[i2][7][0] && !(data2[i].sta[i2 - 1][7][0] == 2 && data2[i].sta[i2][7][0] == 3)))) {
            //console.log(JSON.parse(JSON.stringify(data2[i].sta[i2])),JSON.parse(JSON.stringify(temp.c.city)),data2[i].sta[i2 - 1][7][0],temp.c.city[2][0][0],temp.c.city[3][0][0],JSON.parse(JSON.stringify(temp.c.cityh)));
            if (data2[i].sta[i2 - 1][7][0] == 3) {
                if (temp.c.city[3][0][0] === undefined) {
                    temp.c.cityh[data2[i].sta[i2 - 1][7][0]]++;
                    temp.c.city[2][0] = data2[i].sta[i2 - 1][7].concat();
                    temp.c.city[2][1] = JSON.parse(JSON.stringify(temp.c.kiro));
                    temp.c.city[2][2] = data2[i].sta[i2 - 1][0];
                    if (data2[i].sta[i2 - 1][6] % 10 == 1) {
                        temp.c.city[2][1][temp.i4[0][1]][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2 - 1][4]);
                        temp.c.city[2][1][temp.i4[0][1]][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2 - 1][5]);
                        temp.c.city[2][1][0][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2 - 1][4]);
                        temp.c.city[2][1][0][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2 - 1][5]);
                    } else {
                        temp.c.city[2][1][temp.i4[0][1]][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2 - 1][4]);
                        temp.c.city[2][1][0][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2 - 1][4]);
                    } if (/441018|440145/.test(data2[i].sta[i2][0]) && temp.c.city[1][0][0] == undefined) {
                        temp.c.city[0][0][0] = 2;
                        temp.c.city[0][0][1] = temp.c.city[2][0][1];
                        temp.c.city[0][1] = JSON.parse(JSON.stringify(temp.c.city[2][1]));
                        temp.c.city[0][2] = data2[i].sta[i2 - 1][0];
                        if (440145 == data2[i].sta[i2][0]) [temp.c.city[0][3],temp.c.city[2][3]] = [true,true];
                        temp.c.cityh[2]++;
                    }
                } else if (temp.c.city[3][0][0] == 3) {
                    if (/441018|440145|440106/.test(data2[i].sta[i2][0])) {
                        if (temp.c.city[1][0][0] == 2) {
                            temp.c.city[1] = [[, 0, 0, 0], [0, 0, 0], 0];
                        } else if (temp.c.city[1][0][0] == void 0 && temp.c.city[0][0][0] == void 0) { //東京都区内→東京山手線内→品川→新横浜または東京都区内→東京山手線内→上野→大宮と来た場合に限る
                            temp.c.city[0][0][0] = 2;
                            temp.c.city[0][0][1] = data2[i].sta[i2 - 1][7][1];
                            temp.c.city[0][1] = JSON.parse(JSON.stringify(temp.c.kiro));
                            temp.c.city[0][2] = data2[i].sta[i2 - 1][0];
                            if (data2[i].sta[i2][0] == 440145) temp.c.city[0][3] = true;
                            if (i2 - 1 != 0 && temp.c.city[0][2] == 440106) {
                                temp.c.city[0][1][0][0] += 6.8;
                                temp.c.city[0][1][3][0] += 6.8;
                            } else if (i2 - 1 != 0 && temp.c.city[0][2] == 441003) {
                                temp.c.city[0][1][0][0] += 3.6;
                                temp.c.city[0][1][2][0] += 3.6; 
                            }
                        } temp.c.cityh[2]++;
                    } 
                    temp.c.city[3] = [[, 0, 0], [0, 0, 0], 0];
                    temp.c.cityh[3]++;
                }
            } else {
                if (temp.c.city[1][0][0] === undefined) {
                    if (sets.k16032 && ((data2[i].sta[i2 - 1][0] == 610132 && data2.length > i + 1 && data2[i + 1].line == "トウサ" && data2[i + 1].sta?.[1]?.[0] == 612307) || (data2[i].sta[i2 - 1][0] == 612307 && data2.length > i + 1 && data2[i + 1].line == "トウカ" && data2[i + 1].sta?.[1]?.[0] == 610132) || (data2[i].sta[i2 - 1][0] == 620827 && data2.length > i + 1 && data2[i + 1].line == "オサヒ" && data2[i + 1].sta?.[1]?.[0] == 612215) || (data2[i].sta[i2 - 1][0] == 612215 && data2.length > i + 1 && data2[i + 1].line == "カンサ" && data2[i + 1].sta?.[1]?.[0] == 620827))) return 0;
                    if (data2[i].line == "ホクリ" && ((data2[i].sta[0][0] == 610115 && i > 0 && data2[i - 1].line == "トウカ" && data2[i - 1].sta.length > 1 && data2[i - 1].sta.at(-2)[0] == 610116)) || (data2[i].sta[0][0] == 610116 && i > 0 && data2[i - 1].line == "シンカ")) return 0;//米原経由を堅田経由に補正する場合、補正前の東海道線山科で京都市内を出たことになってしまうため、北陸線のdata2で山科からもう一度京都市内に入るのを防止。新幹線を通る場合も似た感じで防止。
                    
                    temp.c.cityh[data2[i].sta[i2 - 1][7][0]]++;
                    temp.c.city[0][0] = data2[i].sta[i2 - 1][7];
                    temp.c.city[0][1] = JSON.parse(JSON.stringify(temp.c.kiro));
                    temp.c.city[0][2] = data2[i].sta[i2 - 1][0];
                    if (data2[i].sta[i2 - 1][6] % 10 == 1) {
                        temp.c.city[0][1][temp.i4[0][1]][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2 - 1][4]);
                        temp.c.city[0][1][temp.i4[0][1]][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2 - 1][5]);
                        temp.c.city[0][1][0][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2 - 1][4]);
                        temp.c.city[0][1][0][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2 - 1][5]);       
                    } else {
                        temp.c.city[0][1][temp.i4[0][1]][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2 - 1][4]);   
                        temp.c.city[0][1][0][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2 - 1][4]);
                    }
                } else if (temp.c.city[1][0][0] == data2[i].sta[i2 - 1][7][0]) {
                    if (sets.k16032 && ((data2[i].sta[i2 - 1][0] == 610132 && data2.length > i + 1 && data2[i + 1].line == "トウサ" && data2[i + 1].sta?.[1]?.[0] == 612307) || (data2[i].sta[i2 - 1][0] == 612307 && data2.length > i + 1 && data2[i + 1].line == "トウカ" && data2[i + 1].sta?.[1]?.[0] == 610132) || (data2[i].sta[i2 - 1][0] == 620827 && data2.length > i + 1 && data2[i + 1].line == "オサヒ" && data2[i + 1].sta?.[1]?.[0] == 612215) || (data2[i].sta[i2 - 1][0] == 612215 && data2.length > i + 1 && data2[i + 1].line == "カンサ" && data2[i + 1].sta?.[1]?.[0] == 620827))) return 0;
                    temp.c.city[1] = [[,0,0,0],[0,0,0],0];
                    temp.c.cityh[data2[i].sta[i2 - 1][7][0]]++;
                }
            }
        } if (((data2[i].sta[i2 - 1][7] === undefined || data2[i].sta[i2 - 1][7] === false) && !(data2[i].sta[i2][7] === undefined || data2[i].sta[i2][7] === false)) || (((data2[i].sta[i2 - 1][7] !== undefined && data2[i].sta[i2 - 1][7] !== false) && (data2[i].sta[i2][7] !== undefined && data2[i].sta[i2][7] !== false)) && (data2[i].sta[i2 - 1][7][0] != data2[i].sta[i2][7][0] && !(data2[i].sta[i2 - 1][7][0] == 3 && data2[i].sta[i2][7][0] == 2)))) {
            if (data2[i].sta[i2][7][0] == 3) {
                if (temp.c.city[3][0][0] === undefined) {
                    temp.c.cityh[3]++;
                    temp.c.city[3][0] = data2[i].sta[i2][7].concat();
                    temp.c.city[3][1] = JSON.parse(JSON.stringify(temp.c.kiro));
                    temp.c.city[3][2] = data2[i].sta[i2][0];
                    if (data2[i].sta[i2][6] % 10 == 1) {
                        temp.c.city[3][1][temp.i4[1][1]][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                        temp.c.city[3][1][temp.i4[1][1]][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
                        temp.c.city[3][1][0][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                        temp.c.city[3][1][0][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
                    } else {
                        temp.c.city[3][1][temp.i4[1][1]][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                        temp.c.city[3][1][0][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                    } if ((/441018|440145/.test(data2[i].sta[i2 - 1][0])) && temp.c.city[1][0][0] === undefined) {
                        temp.c.city[1][0][0] = 2;
                        temp.c.city[1][0][1] = temp.c.city[3][0][1];
                        temp.c.city[1][1] = JSON.parse(JSON.stringify(temp.c.city[3][1]));
                        temp.c.city[1][2] = data2[i].sta[i2][0];
                        if (data2[i].sta[i2 - 1][0] == 440145) [temp.c.city[1][3],temp.c.city[3][3]] = [true,true];
                        temp.c.cityh[2]++;//東京山手線内と東京都区内に同時に入る場合、東京都区内にも履歴を加算
                    }
                }
            } else {
                if (temp.c.city[1][0][0] === undefined) {
                    if (sets.k16032 && ((data2[i].sta[i2][0] == 612307 && i - 1 >= 0 && data2[i - 1].line == "トウカ" && data2[i - 1].sta.at(-2)?.[0] == 610132) || (data2[i].sta[i2][0] == 610132 && i - 1 >= 0 && data2[i - 1].line == "トウサ" && data2[i - 1].sta.at(-2)?.[0] == 612307) || (data2[i].sta[i2][0] == 620827 && i - 1 >= 0 && data2[i - 1].line == "オサヒ" && data2[i - 1].sta.at(-2)?.[0] == 612215) || (data2[i].sta[i2][0] == 612215 && i - 1 >= 0 && data2[i - 1].line == "カンサ" && data2[i - 1].sta.at(-2)?.[0] == 620827))) return 0;
                    temp.c.cityh[data2[i].sta[i2][7][0]]++;
                    temp.c.city[1][0] = data2[i].sta[i2][7].concat();
                    temp.c.city[1][1] = JSON.parse(JSON.stringify(temp.c.kiro));
                    temp.c.city[1][2] = data2[i].sta[i2][0];
                    if (data2[i].sta[i2][6] % 10 == 1) {
                        temp.c.city[1][1][temp.i4[1][1]][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                        temp.c.city[1][1][temp.i4[1][1]][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
                        temp.c.city[1][1][0][1] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                        temp.c.city[1][1][0][2] += Math.abs(data2[i].sta[temp.i3][5] - data2[i].sta[i2][5]);
                    } else {
                        temp.c.city[1][1][temp.i4[1][1]][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                        temp.c.city[1][1][0][0] += Math.abs(data2[i].sta[temp.i3][4] - data2[i].sta[i2][4]);
                    }
                }
            }
        }
    }         
    return 0;
} function display (v1,v2,v3) {
    /*document.getElementById("fare").innerHTML = v1;
    document.getElementById("eigyokiro").innerHTML = customround(v2[0][0] + v2[0][1]);
    document.getElementById("unchinkiro").innerHTML = customround(v2[0][0] + v2[0][2]);
    document.getElementById("skiro").innerHTML = customround(v3);
    document.getElementById("akiro").innerHTML = customround(v2[0][0] + v2[0][1] + v3);*/
    info.display();
    /*document.getElementById("s_n").innerHTML = temp.sf[0][1];
    document.getElementById("s_c").innerHTML = `${(temp.sf[0][0].toString().length == 6) ? "△" : ""}${temp.sf[0][0]}`;
    document.getElementById("f_n").innerHTML = temp.sf[1][1];
    document.getElementById("f_c").innerHTML = `${(temp.sf[1][0].toString().length == 6) ? "△" : ""}${temp.sf[1][0]}`;
    *///f.dom.valid2();
} 
 function customround(number) {
    const shift = Math.pow(10, 1);
    return Math.round(number * shift) / shift;
} Object.defineProperty(String.prototype, 'types', {
    get: function () {
        temp.a1 = this.toString();
        return function () {
            if (!isNaN(Number(temp.a1)) && temp.a1.length > 4) return 0; //事務管理コード
            else if (/^[ァ-ヶ]*$/.test(temp.a1)) {
                if (/トマム|ニセコ|マキノ/.test(temp.a1)) return 1; //駅名
                else if (temp.a1.length == 3 || /^オカ$|^クレ$|^ミト$|^ナラ$|^ウノ|^キヒ$|^ウヘ$|^カヘ$|^ヒミ$|^ミネ$|^ヨト$|^ムキ$|ミヤクウ|ウチウソ|セキシソ|ウチコソ|ヒサセソ/.test(temp.a1) || sta.alltkana.includes(temp.a1) == true) return 3; //路線カナコード
                else if (temp.a1.length == 4) return 2; //駅名カナコード
                else return 1; //駅名
            } else if (temp.a1.length == 5 && /^[ァ-ヶ]*$/.test(temp.a1.substring(0,4)) && temp.a1.charAt(4) == "B") return 2;
            else if ((temp.a1.length == 4 && isNaN(Number(temp.a1[3])) == false) || (/^[ァ-ヶ]*$/.test(temp.a1.substring(0,4)) && temp.a1.length == 4)) return 3; 
            else return 1; //駅名
        };
    }
}); Object.defineProperty(String.prototype, 'typec', {
    get: function () {
        temp.a1 = this.toString();
        return function () {
            if (/クレミ|クレカ|ウヘオ|ウヘウ/.test(temp.a1) || (temp.a1.length == 4 && /^[ァ-ヶ]*$/.test(temp.a1) && !/ミヤクウ|ウチウソ|セキシソ|ウチコソ|ヒサセソ/.test(temp.a1))) return 1;//特殊経由線カナコード
            else if (isNaN(parseFloat(temp.a1))) return 0;//通常のカナコード
            else return 2;//私鉄接続駅コード
        };
    }
});let analy = {};
temp.haifun = ["サッポロビール庭園","ガーラ湯沢","万座・鹿沢口","上越国際スキー場前","岩原スキー場前","高輪ゲートウェイ","広川ビーチ","ユニバーサルシティ","ラベンダー畑","バルーンさが","南三陸町役場・病院前","呉ポートピア","鈴鹿サーキット稲生","鹿島サッカースタジアム","東京テレポート","品川シーサイド","東武ワールドスクウェア","モノレール浜松町","流通センター","羽田空港第１ターミナル","羽田空港第２ターミナル","羽田空港第３ターミナル","とうきょうスカイツリー"];//ハイフンあるいは中黒入りの駅名対策
analy.f = (fst,fin,v,m,h,yosan_tf) => { //mが0ならselect操作あり、1ならselect操作なし
    if (yosan_tf == void 0) yosan_tf = true;
    if (m == 0) {
        /*while (1 < document.getElementsByClassName("line").length) document.getElementsByClassName("line")[1].remove()
        while (document.getElementsByClassName("sta").length) document.getElementsByClassName("sta")[0].remove();*/
    } 
    if (h != false) v = henkan.f(v,fst,fin);//カナコードに変換（簡易的だが）
    [data2,temp.co] = [[],[]];
    v += `-${fin}`;
    temp.co2 = v.replace(/\s+/g, "").split(/[-ー]/);
    if (temp.co2[temp.co2.length - 2].toString().length == 5 && temp.co2[temp.co2.length - 2].toString().charAt(4) == "B") temp.co2.splice(temp.co2.length - 2,1);
    if ((m == 0 || m == undefined) && fst == "" && fin == "" && temp.co2.length == 2) {
        mode = 0;
        enter(0,0,0,[[temp.co2[0]]]);
        return 0;
    } temp.co4 = [[],[],[]];
    
    //console.log(yosan_tf,...temp.co2)
    if (yosan_tf) {
        for (let i = 0;i < temp.co2.length;i++) {
            if (temp.co2[i] == "ヨサン2") {
            if ((i > 0 && temp.co2[i - 1] == "ヨサン") || (i > 1 && temp.co2[i - 2] == "ヨサン")) {
                //temp.co2.splice(i,1);
                //i--;
                temp.co2.splice(i,1,"701486","ウチコソ");
            } else {
            temp.co2[i] = "ウチコソ";
if (i < temp.co2.length - 1 && temp.co2[i + 1] == "ヨサン") temp.co2.splice(i + 1,0,"701486");
                    }
        } else if (temp.co2[i] == "ヨサン3") {
            if ((i > 0 && temp.co2[i - 1] == "ヨサン") || (i > 1 && temp.co2[i - 2] == "ヨサン")) {
                if (i < temp.co2.length - 1 && temp.co2[i + 1] == "ヨサン") temp.co2.splice(i,1,"701464","ヨサン9");
                else {
                    //temp.co2.splice(i,1);
                    //i--;
        temp.co2.splice(i,1,"701464","ウチコソ");
                }
            } else {
                temp.co2[i] = "ウチコソ";
                if (i < temp.co2.length - 1 && temp.co2[i + 1] == "ヨサン") temp.co2.splice(i + 1,0,"701464");
            }
        } else if (temp.co2[i] == "ウチコ") {
            /*if ((i > 0 && temp.co2[i - 1] == "ヨサン") || (i > 1 && temp.co2[i - 2] == "ヨサン")) {
                temp.co2.splice(i,1);
                i--;
            } else {*/
                temp.co2[i] = "ウチコソ";
            //}
        }
        }
        for (let i = 0;i < temp.co2.length;i++) { //予讃線関連のカナコード変更
        //console.log(temp.co2[i]);
        if (temp.co2[i] == "ヨサン" && !(i > 0 && temp.co2[i - 1] =="ヨサン")) {
            temp.yosan4 = [sta.kana["ヨサン"].sta.findIndex((e) => e[0] == 701486),sta.kana["ヨサン"].sta.findIndex((e) => e[0] == 701464)];
            temp.yosan5 = ['',(/ヨト/.test(temp.co2[i + 1]) || sta.kana["ヨサン"].sta.findIndex((e) => (e[0] == temp.co2[i + 1] || e[1] == temp.co2[i + 1] || e[2] == temp.co2[i + 1])) >= temp.yosan4[1]) , /コウト|トサン|ヒサセ|ヒサセソ/.test(temp.co2[i + 1]) || ((sta.kana["ヨサン"].sta.findIndex((e) => (e[0] == temp.co2[i + 1] || e[1] == temp.co2[i + 1] || e[2] == temp.co2[i + 1])) < temp.yosan4[0] && sta.kana["ヨサン"].sta.findIndex((e) => (e[0] == temp.co2[i + 1] || e[1] == temp.co2[i + 1] || e[2] == temp.co2[i + 1])) != -1)),""]
            if (i == 0) {
                temp.yosan5[0] = sta.kana["ヨサン"].sta.findIndex((e) => (e[0] == fst || e[1] == fst || e[2] == fst)) < temp.yosan4[0] && sta.kana["ヨサン"].sta.findIndex((e) => (e[0] == fst || e[1] == fst || e[2] == fst)) != -1;
                temp.yosan5[3] = (/ヨト/.test(fst) || sta.kana["ヨサン"].sta.findIndex((e) => (e[0] == fst || e[1] == fst || e[2] == fst)) >= temp.yosan4[1]);
            } else {
                temp.yosan5[0] = /コウト|トサン|ヒサセ|ヒサセソ/.test(temp.co2[i - 1]) || (sta.kana["ヨサン"].sta.findIndex((e) => (e[0] == temp.co2[i - 1] || e[1] == temp.co2[i - 1] || e[2] == temp.co2[i - 1])) < temp.yosan4[0] && sta.kana["ヨサン"].sta.findIndex((e) => (e[0] == temp.co2[i - 1] || e[1] == temp.co2[i - 1] || e[2] == temp.co2[i - 1])) != -1);
                temp.yosan5[3] = (/ヨト/.test(temp.co2[i - 1]) || sta.kana["ヨサン"].sta.findIndex((e) => (e[0] == temp.co2[i - 1] || e[1] == temp.co2[i - 1] || e[2] == temp.co2[i - 1])) >= temp.yosan4[1]);
            } //console.log(...temp.yosan5,JSON.stringify(temp.co2));
            if (temp.yosan5[0] && temp.yosan5[1]) {
                if (i > 0 && temp.co2[i - 1] == "701464");
                else{
                temp.co2.splice(i,0,"ヨサン",'701486',"ヨサン9",'701464');
                if (/^伊予大洲$|^701464$|^シコオス$/.test(fin)) {
                    temp.co2.pop();
                    temp.co2.pop();
                    i += 3;
                } else i += 5;}
            } else if (temp.yosan5[0] && !temp.yosan5[2] && !temp.yosan5[3]) {
                if (i < temp.co2.length - 1 && /向井原|701486|シコムカ|ヨサン2/.test(temp.co2[i + 1]));
                else {
                    if (i > 0 && temp.co2[i - 1] == "701464") {
                        temp.co2.splice(i,0,"ヨサン9");
                    } else {
                    temp.co2.splice(i + 1,0,'701486',"ヨサン9");
                    i += 3;
                    console.log(...temp.co2,i)
                    if (temp.co2[i] == "ヨサン3") i--;
                    }
                }
            } else if (!temp.yosan5[0] && temp.yosan5[1] && !temp.yosan5[2] && !temp.yosan5[3]) {
                //console.log("234455678",JSON.parse(JSON.stringify(temp.co2)));
                if (temp.co2.length - 1 == i + 1 && /^伊予大洲$|^701464$|^シコオス$/.test(temp.co2[i + 1])) {
                    if (i > 0 && temp.co2[i - 1] == "701486") temp.co2[i] = "ヨサン9";
                    else temp.co2[0] = "ヨサン9";
                } else {
                    //if (i == 0 && /^伊予大洲$|^シコオス$|^701464$/.test(fst));
                    if (i == 0 && temp.co2.length - 1 > i && temp.co2[i + 1] == "701464") {
                        temp.co2[i] = "ヨサン9";
                        i++;
                    } else {
                    temp.co2.splice(i,0,'ヨサン9','701464');
                    i += 3;
                    }
                } //console.log(...temp.co2)
            } else if (temp.yosan5[2] && temp.yosan5[3]) {
                //console.log(temp.co2,i);
                if ((i == 0 && /伊予大洲|701464|シコオス/.test(fst)) || (i > 0 && temp.co2[i - 1] == "701464")) {
                    temp.co2.splice(i,1,"ヨサン9",'701486',"ヨサン");
                    i += 3;
                } else {
                    temp.co2.splice(i + 1,0,'701464',"ヨサン9",'701486',"ヨサン");
                    i += 5;
                }
            } else if (!temp.yosan5[0] && !temp.yosan5[1] && temp.yosan5[2] && !temp.yosan5[3]) {
                /*if (i > 0 && temp.co2[i - 1] == "701486") temp.co2.splice(i,0,"ヨサン9",'701464');
                else*/ if (i > 1 && temp.co2[i - 2] == "ウチコソ" && temp.co2[i - 1] == "701486");
                else temp.co2.splice(i,0,'ヨサン9');
                i += 3;
            } else if (!temp.yosan5[0] && !temp.yosan5[1] && !temp.yosan5[2] && temp.yosan5[3]) {
                if (i < temp.co2.length - 1 && /伊予大洲|701464|シコオス|ヨサン3/.test(temp.co2[i + 1]));
                else {
                    if (/伊予大洲|701464|シコオス/.test(fst)) temp.co2.splice(i,1,'ヨサン9');
                    else {
                        temp.co2.splice(i + 1,0,'701464','ヨサン9');
                        i += 2;
                    }
                }
            } else if (!temp.yosan5[0] && !temp.yosan5[1] && !temp.yosan5[2] && !temp.yosan5[3]) {
                temp.co2.splice(i,1,"ヨサン9");
            }
            //console.log(temp.yosan5);
        } /*else if (temp.co2[i] == "ヨサン2") {
            if ((i > 0 && temp.co2[i - 1] == "ヨサン") || (i > 1 && temp.co2[i - 2] == "ヨサン")) {
                //temp.co2.splice(i,1);
                //i--;
                temp.co2.splice(i,1,"701486","ウチコソ");
            } else {
            temp.co2[i] = "ウチコソ";
if (i < temp.co2.length - 1 && temp.co2[i + 1] == "ヨサン") temp.co2.splice(i + 1,0,"701486");
                    }
        } else if (temp.co2[i] == "ヨサン3") {
            console.log(3620)
            if ((i > 0 && temp.co2[i - 1] == "ヨサン") || (i > 1 && temp.co2[i - 2] == "ヨサン")) {
                if (i < temp.co2.length - 1 && temp.co2[i + 1] == "ヨサン") temp.co2.splice(i,1,"701464","ヨサン9");
                else {
                    //temp.co2.splice(i,1);
                    //i--;
        temp.co2.splice(i,1,"701464","ウチコソ");
                }
            } else {
                temp.co2[i] = "ウチコソ";
                if (i < temp.co2.length - 1 && temp.co2[i + 1] == "ヨサン") temp.co2.splice(i + 1,0,"701464");
            }f
        } else if (temp.co2[i] == "ウチコ") {
            /*if ((i > 0 && temp.co2[i - 1] == "ヨサン") || (i > 1 && temp.co2[i - 2] == "ヨサン")) {
                temp.co2.splice(i,1);
                i--;
            } else {*/
                //temp.co2[i] = "ウチコソ";
            //}
        /*} */else if (temp.co2[i] == "オサヒ" || temp.co2[i] == "オサヒ2") {
            temp.co2[i] = "オサヒ";
            //if (i > 0 && /新大阪|オサシオ|610155|シンカ|トウカ/.test(temp.co2[i - 1]))
            // console.log(i,fin,temp.co2.length,JSON.parse(JSON.stringify(temp.co2)));
            if (i > 0 && temp.co2[i - 1] == "カタマ") {
                if ((i < temp.co2.length - 1 && /新大阪|610155|オサシオ|トウカ|シンカ/.test(temp.co2[i + 1])) || (i == temp.co2.length - 1 && sta.kana["オサヒ"].sta.findIndex((e) => e[0] == 610918) < sta.kana["オサヒ"].sta.findIndex((e) => e[0] == fin || e[1] == fin || e[2] == fin))) temp.co2.splice(i,0,"610918");//鴫野接続
                else temp.co2.splice(i,0,"610917");//放出接続
                i += 2;
            } else if (i < temp.co2.length - 1 && temp.co2[i + 1] == "カタマ") {
                if ((i > 0 && /新大阪|610155|オサシオ|トウカ|シンカ/.test(temp.co2[i - 1])) || (i == 0 && -1 < sta.kana["オサヒ"].sta.findIndex((e) => e[0] == 610918) <sta.kana["オサヒ"].sta.findIndex((e) => e[0] == fst || e[1] == fst || e[2] == fst))) temp.co2.splice(i + 1,0,"610918");//鴫野接続
                else temp.co2.splice(i + 1,0,"610917");//放出接続
                i++;
            }
        } //console.log(temp.co2,i);
    }
    for (let i = 0;i < temp.co2.length;i++) {
        if (temp.co2[i] == "ウチコソ") {
            if (i > 0 && temp.co2[i - 1] == "ヨサン") {
                temp.co2.splice(i,1);
                i--;
            } else temp.co2[i] = "ヨサン";
        } if (i > 1 && temp.co2[i] == "ヨサン" && temp.co2[i - 2] == "ヨサン" && /^701464$|^701486$/.test(temp.co2[i - 1])) {
            temp.co2.splice(i - 1,2);
            i -= 2;
        }
    } 
    }
    for (let i = 0;i < temp.co2.length;i++) {
        for (let i2 = 0;i2 < temp.haifun.length;i2++) {
            temp.hai2 = temp.haifun[i2].split(/・|ー/);
            if (temp.co2[i] == temp.hai2[0] && i + 1 < temp.co2.length && temp.co2[i + 1] == temp.hai2[1]) {
                temp.co2[i] = temp.haifun[i2];
                temp.co2.splice(i + 1,1);
                break;
            }
        }/*if (temp.co2[i] == "ガ" && i + 1 < temp.co2.length && temp.co2[i + 1] == "ラ湯沢") {
            temp.co2[i] = "ガーラ湯沢";
            temp.co2.splice(i + 1,1);
        } else if (temp.co2[i] == "万座" && i + 1 < temp.co2.length && temp.co2[i + 1] == "鹿沢口") {
            temp.co2[i] = "万座・鹿沢口";
            temp.co2.splice(i + 1,1);
        } else*/ if (temp.co2[i] == "あしかがフラワ" && i + 2 < temp.co2.length && temp.co2[i + 1] == "パ" && temp.co2[i + 2] == "ク") {
            temp.co2[i] = "あしかがフラワーパーク";
            temp.co2.splice(i + 1,2);
        } else if (temp.co2[i] == "羽田空港第１・第２タ" && i + 1 < temp.co2.length && temp.co2[i + 1] == "ミナル") {
            temp.co2[i] = "羽田空港第１・第２ターミナル";
            temp.co2.splice(i + 1, 1);
        } else if (temp.co2[i] == "スペ" && i + 2 < temp.co2.length && temp.co2[i + 1] == "スワ" && temp.co2[i + 2] == "ルド") {
            temp.co2[i] = "スペースワールド";
            temp.co2.splice(i + 1, 2);
        } else if (temp.co2[i] == "羽田空港第１" && i + 2 < temp.co2.length && temp.co2[i + 1] == "第２タ" && temp.co2[i + 2] == "ミナル") {
            console.log(282883);
            temp.co2[i] = "羽田空港第１・第２ターミナル";
            temp.co2.splice(i + 1, 3);
        } //console.log(temp.co2);
    }
    for (let i = 0;i < temp.co2.length;i++) {  
        if (sta.allskana2.includes(temp.co2[i].toString())) {
            //console.log(JSON.parse(JSON.stringify(temp.co2)),JSON.parse(JSON.stringify(temp.co)));
            if (i > 0 && temp.co2[i - 1].toString().types() == 3 && ((temp.co2.length - 1 > i && sta.allskana2.includes(temp.co2[i + 1].toString()) && sta.skana2[temp.co2[i]].code == sta.skana2[temp.co2[i + 1]].code)/* || temp.co2.length - 1 == i*/)) {
                temp.co2.splice(i,1,sta.skana2[temp.co2[i].toString()].sta,sta.skana2[temp.co2[i].toString()].code);
                temp.co.push(temp.co2[i]);
                i++;
            } else if (temp.co2.length > i + 1 && temp.co2[i + 1].toString().types() == 3 && 0 < i && sta.allskana2.includes(temp.co2[i - 1].toString()) && sta.skana2[temp.co2[i]].code == sta.skana2[temp.co2[i - 1]].code) {
                temp.co2.splice(i,1,sta.skana2[temp.co2[i].toString()].sta);
            } else if (i == 0 && temp.co2.length > 0) {
                if (temp.co2[1].toString().types() == 3) temp.co2.splice(0,1,sta.skana2[temp.co2[i].toString()].code,sta.skana2[temp.co2[i].toString()].sta);
                else{ 
                    if (temp.co2[1].length == 5 && temp.co2[1].charAt(4) == 'B') temp.co2[1] = temp.co2[1].substring(0,4);
                    temp.i26 = sta.skana[sta.skana2[temp.co2[i].toString()].code].sta.find((e) => (e[0] == temp.co2[1] || e[1] == temp.co2[1] || e[2] == temp.co2[1] || e[6] == temp.co2[1]));
                    /*if (temp.i26 == void 0 && temp.co2.length > i + 2 && temp.co2[i + 2].toString().types() == 3) {
                        temp.i26 = sta.kana[temp.co2[i + 2]].sta.find((e) => e[3].includes(temp.co2[i].toString()));
                        temp.co2.splice(0,2,sta.skana2[temp.co2[i].toString()].code,sta.skana2[temp.co2[i].toString()].sta);
                    } */if (temp.i26 != void 0 && (temp.i26[0] == sta.skana2[temp.co2[i].toString()].sta.toString() || temp.i26[6] == sta.skana2[temp.co2[i].toString()].sta.toString())) {
                        temp.co2.splice(0,2,sta.skana2[temp.co2[i].toString()].code,sta.skana2[temp.co2[i].toString()].sta);
                    } else {
                        temp.co2[0] = sta.skana2[temp.co2[i].toString()].code;
                    }
                }
            } else if (i == temp.co2.length - 2 && temp.co2.length > 2) {
                if (temp.co2[temp.co2.length - 3].toString().types() == 3) temp.co2.splice(i,1,sta.skana2[temp.co2[i].toString()].sta,sta.skana2[temp.co2[i].toString()].code);
                else temp.co2.splice(i - 1,2,sta.skana2[temp.co2[i].toString()].sta,sta.skana2[temp.co2[i].toString()].code);
                temp.co.push(temp.co2[i]);
                i++;
            } else {
                temp.co2[i] = sta.skana2[temp.co2[i].toString()].code;
            } if (temp.co2.length > 0 && temp.co2[i - 1] == temp.co2[i]) {
                temp.co2.splice(i,1);
                i--;
                continue;
            } //console.log(JSON.parse(JSON.stringify(temp.co2)),JSON.parse(JSON.stringify(temp.co)));
        }
        if (i > 0 && temp.co2[i - 1] == temp.co2[i]) continue;
        temp.co3 = temp.co2[i].toString().types();
        if (temp.co3 == 0);
        else if (temp.co3 == 3 && i < temp.co2.length - 1 && sta.alltkana.includes(temp.co2[i]) && temp.co2[i + 1] == sta.tkana[temp.co2[i]].pair) {
            temp.co.push(sta.tkana[temp.co2[i + 1]].none,sta.tkana[temp.co2[i]].kana,sta.tkana[temp.co2[i]].none);
            temp.co2[i] = sta.tkana[temp.co2[i]].kana;
            temp.co2.splice(i,1);
            continue;
        } else if (temp.co3 == 3 && i > 0 && typeof temp.co2[i - 1] != "number" && temp.co2[i - 1].types() == 3) {
            typec2(i);
            if (typeof temp.co4[1] == "object" && temp.co4[1].kana != void 0) {
                temp.co4[1].tkana = temp.co2[i];
                temp.co2[i] = temp.co4[1].kana;
            } else if ((temp.co2[i - 1] == "カコシ" && temp.co2[i] == "ニツホ") || (temp.co2[i] == "カコシ" && temp.co2[i - 1] == "ニツホ")) {
                temp.co.push(910107,temp.co2[i]); //日豊本線ー鹿児島本線と入力された際に西小倉を接続駅にする
                continue;
            } else if ((temp.co2[i - 1] == "オオサ2" && temp.co2[i] == "カンサ") || (temp.co2[i] == "オオサ2" && temp.co2[i - 1] == "カンサ")) {
                if (i - 1 == 0 && temp.co2[i - 1] == "カンサ" && /^620832$|^今宮$|^テンイマ$/.test(fst)) temp.co[temp.co.length - 1] = temp.co2[i];
                else if (temp.co2[i] == "カンサ" && temp.co2.length - 1 == i + 1 && /^620832$|^今宮$|^テンイマ$/.test(fin));
                else temp.co.push(620832,temp.co2[i]); //大阪環状線2ー関西本線と入力された際に今宮を接続駅にする
                continue;
            }
            if (typeof temp.co4[0] != "object") temp.co4[0] = {sta:[]};
            for (let i2 = 0;i2 < temp.co4[0].sta.length;i2++) {
                if (temp.co4[0].sta[i2][3] != false && temp.co4[0].sta[i2][3].indexOf(temp.co2[i]) != -1) {
                    if (temp.co4[1].kana != undefined) {
                        if (temp.co4[1].none == temp.co4[0].sta[i2][0]) continue;
                    } //console.log(i,temp.co2,temp.co4[0]); 
                    if (temp.co2[i - 1].typec() == 2 && temp.co4[0].sta[i2][6] !== false) temp.co.push(temp.co4[0].sta[i2][6]); 
                    else {
                        if (temp.co4[1].kana != undefined && sta.tkana[sta.tkana[temp.co4[1].tkana].pair].none != temp.co4[0].sta[i2][0]) {
                            temp.co.push(temp.co4[0].sta[i2][0]);
                            temp.co2.splice(i, 1, temp.co4[1].kana, sta.tkana[sta.tkana[temp.co4[1].tkana].pair].none.toString());
                            if (i == temp.co2.length - 3) temp.co2.pop();//終端である場合、末尾の駅の指定は不要
                            //console.log(4413)
                        } else {
                            //console.log(4415)
                            if (temp.co.length > 2 && temp.co[temp.co.length - 2] == temp.co4[0].sta[i2][0]) { //特殊経由線から出るとき、入るときと同じ接続駅を選ばない
                                try {
                                    temp.co.push(sta.kana[temp.co[temp.co.length - 1]].sta.filter((e) => (e[3] != false && e[3].includes(temp.co2[i])))[1][0]);
                                } catch (e) {
                                    console.error(e);
                                    temp.co.push(temp.co4[0].sta[i2][0]);
                                }
                            } else if ("tkana" in temp.co4[1] == false && Object.keys(sta.alltkana3).includes(temp.co2[i]) && temp.co.length > 0 && temp.co[temp.co.length - 1] == sta.alltkana3[temp.co2[i]]) {//特殊経由線に入るとき、近い方の接続駅を自動で選択する
                                //console.log(4420)
                                temp.i27 = sta.kana[sta.alltkana3[temp.co2[i]]].sta.flatMap((e, s) => ((e[3] != false && e[3].includes(temp.co2[i])) ? s : []));
                                if (temp.co.length == 1) temp.i28 = sta.kana[sta.alltkana3[temp.co2[i]]].sta.findIndex((e) => e[0] == fst || e[1] == fst || e[2] == fst);
                                else temp.i28 = sta.kana[sta.alltkana3[temp.co2[i]]].sta.findIndex((e) => e[0] == temp.co[temp.co.length - 2]);
                                if (temp.i28 < temp.i27[0]) temp.co.push(sta.kana[sta.alltkana3[temp.co2[i]]].sta[temp.i27[0]][0]);
                                else if (temp.i27[1] < temp.i28) temp.co.push(sta.kana[sta.alltkana3[temp.co2[i]]].sta[temp.i27[1]][0]);
                                else temp.co.push(temp.co4[0].sta[i2][0]);
                            } else { try {if (i > 0 && temp.co2.length > i + 1 && "tkana" in temp.co4[0] == false && Object.keys(sta.alltkana3).includes(temp.co2[i - 1]) && temp.co2[i] == sta.alltkana3[temp.co.at(-1)] && temp.co.length > 0 && (temp.co.length == 1 || (temp.co.length > 2 && temp.co.at(-3) != sta.alltkana3[temp.co2[i - 1]] && (i - 2 < 0 || temp.co2[i - 2].toString().types() == 3)))) { //特殊経由線から出るとき、近い方の接続駅を自動で選択する
                                //console.log(4428,...temp.co,6666,...temp.co2,i,JSON.parse(JSON.stringify(temp.co4)))
                                temp.i27 = sta.kana[sta.alltkana3[temp.co2[i - 1]]].sta.flatMap((e, s) => ((e[3] != false && e[3].includes(temp.co2[i - 1])) ? s : []));
                                /*if (temp.co.length == 1) temp.i28 = sta.kana[sta.alltkana3[temp.co2[i - 1]]].sta.findIndex((e) => e[0] == fst || e[1] == fst || e[2] == fst);
                                else*/ temp.i28 = sta.kana[sta.alltkana3[temp.co2[i - 1]]].sta.findIndex(e => (e[3] != false && e[3].includes(sta.tkana?.[temp.co2[i + 1]]?.kana ?? temp.co2[i + 1])) || e[0] == temp.co2[i + 1] || e[1] == temp.co2[i + 1] || e[2] == temp.co2[i + 1]);
                                if (temp.i28 < temp.i27[0]) temp.co.push(sta.kana[sta.alltkana3[temp.co2[i - 1]]].sta[temp.i27[0]][0]);
                                else if (temp.i27[1] < temp.i28) temp.co.push(sta.kana[sta.alltkana3[temp.co2[i - 1]]].sta[temp.i27[1]][0]);
                                else temp.co.push(temp.co4[0].sta[i2][0]);
                            } else {
                                //console.log(4439,...temp.co,JSON.parse(JSON.stringify(temp.co4)),...temp.co,i)
                                temp.co.push(temp.co4[0].sta[i2][0]); //接続駅を自動で決定
                            }
                            } catch (e) {
                                console.error(e);
                                temp.co.push(temp.co4[0].sta[i2][0]);
                            } 
                            //console.log(...temp.co,i,...temp.co2,JSON.parse(JSON.stringify(temp.co4)))
                            }
                        }
                    } break;
                }
            }
        } else if (temp.co3 == 3){
            if (i > 0 && typeof temp.co2[i - 1] == "number" && sta.alltkana.indexOf(temp.co2[i].toString()) != -1) {
                temp.co2[i] = sta.tkana[temp.co2[i]].kana;
            } else {
                /*if (i < temp.co2.length - 1 && temp.co2[i + 1].length == 5 && temp.co2[i + 1].charAt(4) == "B") {
                    temp.co2[i + 1] = temp.co2[i + 1].substring(0,4);
                    temp.co2[i + 1] = sta.kana[].sta.find((e) => (e[temp.co3] == temp.co2[i]))[0];
                }*/
                if (i < temp.co2.length - 1 && (typeof temp.co2[i + 1] == "number" || (temp.co2[i + 1].length == 5 && temp.co2[i + 1].charAt(4) == "B")) && sta.alltkana.indexOf(temp.co2[i].toString()) != -1) {
                    temp.co2[i] = sta.tkana[temp.co2[i]].kana;
                } 
            } if (i < temp.co2.length - 1 && sta.alltkana.includes(temp.co2[i]) && temp.co2[i + 1] == sta.tkana[temp.co2[i]].pair) {
                temp.co2[i] = sta.tkana[temp.co2[i]].kana;
            }
        } else {
            if (temp.co3 == 2) temp.co2[i] = temp.co2[i].substring(0,4);
            if (i > 0) {
                typec2(i, 2);
                temp.co2_2 = temp.co2[i];
                try {
                    temp.co2[i] = temp.co4[0].sta.find((e) => (e[temp.co3] == temp.co2[i]));
                    if (temp.co2[i][0].toString().length == 7 && temp.co2[i][6] !== false) temp.co2[i] = temp.co2[i][6];
                    else temp.co2[i] = temp.co2[i][0];
                } catch (e) {
                    try {
                        typec2(i);
                        temp.co2[i] = temp.co4[2].sta.find((e) => (e[temp.co3] == temp.co2[i]))[0];
                    } catch (e) {
                        if (temp.co2.length > i + 1 && sta.shinka.includes(temp.co2[i + 1])) temp.co2[i] = sta.kana[temp.co2[i + 1]].sta.find((e) => (e[temp.co3] == temp.co2_2))[0];
                    }
                }
            } else {
                typec2(i);
                temp.co2[i] = temp.co4[2].sta.find((e) => (e[temp.co3] == temp.co2[i]))[0];
            }
        } temp.co.push(temp.co2[i]);
    } if (typeof temp.co[0] == "number" && temp.co[0].toString().length == 6) temp.co.shift();
    else if (sta.alltkana.indexOf(temp.co[0]) != -1) temp.co[0] = sta.tkana[temp.co[0]].kana;
    for (let i = 1;i < temp.co.length;i++) {
        if (temp.co[i - 1] == temp.co[i]) {
            temp.co.splice(i,1);
            i--;
        }
    } temp.co2 = temp.co;
    /*temp.ttt = Date.now();
    console.log(temp.ttt);*/
    if (typeof fst == "number");
    else if (fst.types() == 2) fst = typec2(0,2).sta.find((e) => (e[2] == fst))[0]
    else if (fst.types() == 1) fst = typec2(0,2).sta.find((e) => (e[1] == fst))[0];
    if (typeof temp.co[0] == "number") temp.co.unshift();
    /*if (m == 0) {
        mode = 0;
        enter(0,0,0,[[temp.co[0]]]);
        enter(0,1,0,[[temp.co[0]],[fst]]);
        typec2(0,2);
        enter(1,1,0,[[temp.co[0]],[fst],[temp.co[1] - 0,temp.co4[1].sta.findIndex((element) => (element[0] == temp.co[1] - 0 || element[6] == temp.co[1] - 0))]])
    } else {
        mode = 1;
        if (m == undefined) m = 1;
        typec2(0,2);
        enter(1,1,1,[[temp.co[0],],[fst,],[temp.co[1] - 0,temp.co4[1].sta.findIndex((element) => (element[0] == temp.co[1] - 0 || element[6] == temp.co[1] - 0))]]);
    } for (let i = 2;i < temp.co.length - 1;i++) {
        typec2(i,2);
        if (m == 0) enter(i / 2,0,0,[[temp.co[i]]]);
        if (temp.co[i - 2] != "2200" && temp.co[i - 2].length == 4 && !isNaN(Number(temp.co2[i - 2]))) for (let i2 = 0;i2 < sta.allskana.length;i2++) for (let i3 = 0;i3 < sta.skana[sta.allskana[i2]].sta;i3++) if (sta.skana[sta.allskana[i2]].sta[i3][0] == temp.co[i - 1]) temp.co[i - 1] = sta.skana[sta.allskana[i2]].sta[i3][6];
        enter(i / 2 + 1,1,m,[[temp.co[i],],[temp.co[i - 1],],[temp.co[i + 1] - 0,temp.co4[1].sta.findIndex((element) => (element[0] == temp.co[i + 1] - 0  || element[6] == temp.co[i + 1] - 0))]]);
        i++;
    } console.log(Date.now() - temp.ttt);*/
    analy.f2([fst,...temp.co],m);
    //console.log(Date.now() - temp.ttt);
};
analy.f2 = (v,m) => {
    if (m === void 0) m = 0;
    if (!Array.isArray(v)) v = v.split("-");
    let data22 = [];
    temp.d2 = {i:[]};
    let st1 = "";
    //console.log(v,v[0]);
    for (let i = 1;i < v.length;i += 2) {
        //console.log(i,...v);
        if (typeof v[i - 1] == "string") v[i - 1] = Number(v[i - 1]);
        if (v.length - 1 >= i + 2 && sta?.skana5?.[v[i]]?.[v[i + 2]] !== void 0) v[i + 1] = sta.skana5[v[i]][v[i + 2]];
        //console.log(...v)
        let data23,data24;
        let v2 = ((i - i % 2) * 0.5 + 1);
        let st2,st3;
        //console.log(v[i],i);
        if (v[i].typec() == 2) {
            temp.d2.i = [sta.skana[v[i]].sta.findIndex(e => e[0] == v[i - 1] || e[6] == v[i - 1]),sta.skana[v[i]].sta.findIndex(e => e[0] == v[i + 1] || e[6] == v[i + 1])];
            if (temp.d2.i[0] > temp.d2.i[1]) {
                data23 = JSON.parse(JSON.stringify(sta.skana[v[i]].sta.slice(temp.d2.i[1],temp.d2.i[0] + 1))).reverse();
            } else {
                data23 = JSON.parse(JSON.stringify(sta.skana[v[i]].sta.slice(temp.d2.i[0],temp.d2.i[1] + 1)));
            } data24 = {sta:data23,line:v[i],skanatf:false};
            if ("fare" in sta.skana[v[i]] && sta.skana[v[i]].fare != void 0) data24.fare = sta.skana[v[i]].fare;
            if (m == 0) st2 = [...new Array(sta.skana[v[i]].sta.length)].map((_,ir) => `<option value="${(typeof sta.skana[v[i]].sta[ir][6] == "number" && sta.skana[v[i]].sta[ir][6].toString().length >= 6) ? sta.skana[v[i]].sta[ir][6] : sta.skana[v[i]].sta[ir][0]}" ${(sta.skana[v[i]].sta[ir][0] == data24.sta.at(-1)[0]) ? "selected" : ""}>${sta.skana[v[i]].sta[ir][1]}</option>`).join("");
        } else {
            temp.d2.i = [sta.kana[v[i]].sta.findIndex(e => e[0] == v[i - 1]),sta.kana[v[i]].sta.findIndex(e => e[0] == v[i + 1])];
            if (temp.d2.i[0] > temp.d2.i[1]) {
                data23 = JSON.parse(JSON.stringify(sta.kana[v[i]].sta.slice(temp.d2.i[1],temp.d2.i[0] + 1))).reverse();
                for (let i2 = 0;i2 < data23.length - 1;i2++) {
                    data23[i2][6] = data23[i2 + 1][6];
                }
            } else {
                data23 = JSON.parse(JSON.stringify(sta.kana[v[i]].sta.slice(temp.d2.i[0],temp.d2.i[1] + 1)));
            } //console.log(v[i - 1])
            /*if (data23.length > 0 && data23.at(-1).length > 5)*/ data23[data23.length - 1][6] = void 0;
            data24 = {sta:data23,line:v[i],skanatf:true}; //0024:err:seh:dispatch_user_callback ignoring
            if (/[567]/.test(data23[0]?.[6].numtoarr()[0]) || v[i] == "シンカ") {
                data24.sta2 = [];
                temp.i26 = true;
                if (v[i] == "シンカ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["トウカ"].sta.slice(2,-1).concat(sta.kana["サンヨ"].sta,sta.kana["カコシ"].sta.slice(3,sta.kana["カコシ"].sta.length))));
                else if (v[i] == "ホクシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["トウホ"].sta.slice(0,17).concat(sta.kana["タカサ"].sta)));
                else if (v[i] == "トホシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["トウホ"].sta));    
                else if (v[i] == "キタシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["ホクシ"].sta));
                else if (v[i] == "キユシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["カコシ"].sta));
                else if (v[i] == "ニキシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["ナカサ"].sta));
                else if (v[i] == "カタシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["オウウ"].sta));
                else if (v[i] == "シヨシ") temp.b1 = JSON.parse(JSON.stringify(sta.kana["トウホ"].sta.slice(0,17).concat(sta.kana["タカサ"].sta,sta.kana["シヨエ"].sta,sta.kana["シンエ"].sta.slice(sta.kana["シンエ"].sta.findIndex((e) => e[0] == 301129) + 1,sta.kana["シンエ"].sta.length))));
                else temp.i26 = false;
                if (temp.i26) {
                    for (let i = 0;i < data23.length - 1;i++) {
                        temp.b2 = new Array(2);
                        for (let i2 = 0;i2 < temp.b1.length;i2++) {
                        if (temp.b1[i2][0] == data23[i][0] || (data23[i][6].toString().length == 7 && temp.b1[i2][0] == data23[i][6])) temp.b2[0] = i2;
                        else if (temp.b1[i2][0] == data23[i + 1][0]) temp.b2[1] = i2;
                        } if (temp.b2[0] === undefined || temp.b2[1] === undefined) data24.sta2.push(data23[i]);
                        else if (temp.b2[0] > temp.b2[1]) data24.sta2.push(...temp.b1.slice(temp.b2[1] + 1,temp.b2[0] + 1).reverse());
                        else data24.sta2.push(...temp.b1.slice(temp.b2[0],temp.b2[1]));
                    } if (temp.b2[1] === undefined) data24.sta2.push(data23.at(-1));
                    else data24.sta2.push(temp.b1[temp.b2[1]]);
                }
            }
            if (m == 0) st2 = [...new Array(sta.kana[v[i]].sta.length)].map((_,ir) => `<option value="${sta.kana[v[i]].sta[ir][0]}" ${(sta.kana[v[i]].sta[ir][0] == data24.sta.at(-1)[0]) ? "selected" : ""}>${sta.kana[v[i]].sta[ir][1]}</option>`).join("");
        }
        data22.push(data24);
        //console.log(441031,data24)
        if (data22.at(-1).sta[0][0] == 441031) { //尾久関連調整
            //console.log(441031)
            if (data22[data22.length - 1].sta[1][0] == 441010) data22[data22.length - 1].sta[0][4] = 8.2;
            else data22[data22.length - 1].sta[0][4] = 8.4;
        } else if (data22[data22.length - 1].sta[data22[data22.length - 1].sta.length - 1][0] == 441031) {
            //console.log(441031)
            if (data22.at(-1).sta.at(-2)[0] == 441010) data22[data22.length - 1].sta[data22[data22.length - 1].sta.length - 1][4] = 8.2;
            else data22[data22.length - 1].sta[data22[data22.length - 1].sta.length - 1][4] = 8.4;
        }
        /*if (m == 0) {
            st1 += `<div class="sta" style="top:${((v2 - 1) * 40 + 60)}px;"><select class="sta2" name="sta" onchange="enter(${(v2)},1)"><option value="" hidden>駅を選択</option>${st2}</select></div>`;
        //console.log(data24.sta.at(-1));
        if (Array.isArray(data24.sta.at(-1)[3])) {
            st3 = [...new Array(data24.sta.at(-1)[3].length)].map((_,ir) => `<option value=${data24.sta.at(-1)[3][ir]} ${(i + 2 < v.length && data24.sta.at(-1)[3][ir] == v[i + 2]) ? "selected" : ""}>${sta[(data24.sta.at(-1)[3][ir].typec() == 2) ? "skana" : "kana"][data24.sta.at(-1)[3][ir]].name2}</option>`).join("");
            //console.log(st3);
            st1 += `<div class="line" style="top:${((v2) * 40 + 40)}px;"><select class="line2" name="line" onchange="enter(${v2},0)"><option value="" hidden>路線を選択</option>${st3}</select></div>`;
        } }*/
    }
    /*if (m == 0) {
    enter(0,0,0,[[v[1]]]);
    enter(0,1,0,[[v[1]],[v[0]]]);
    /*document.getElementsByClassName("sta")[document.getElementsByClassName("sta").length - 1].remove();
    document.getElementsByClassName("selectline")[0].appendChild(htmlToNode(st1));
    document.getElementsByClassName('selectline2')[0].scrollTop = document.getElementsByClassName('selectline2')[0].scrollHeight; //下端に移動
    *///}
    data2 = data22;
    return data22;
}
function typec2(i,t) {
    if (i >= 1) {
        if (typeof temp.co2[i - 1] == "number");
        else if (temp.co2[i - 1].typec() == 1) temp.co4[0] = sta.tkana[temp.co2[i - 1]];
        else if (temp.co2[i - 1].typec() == 2) temp.co4[0] = sta.skana[temp.co2[i - 1]];
        else temp.co4[0] = sta.kana[temp.co2[i - 1]];
    } if (typeof temp.co2[i] == "number");
    else if (temp.co2[i].typec() == 1) temp.co4[1] = sta.tkana[temp.co2[i]];
    else if (temp.co2[i].typec() == 2) temp.co4[1] = sta.skana[temp.co2[i]];
    else temp.co4[1] = sta.kana[temp.co2[i]];
    if (t == 2) return temp.co4[1]; //t=2のときはここで終了
    else if (typeof temp.co2[i + 1] == "number");
    else if (temp.co2[i + 1].typec() == 1) temp.co4[2] = sta.tkana[temp.co2[i + 1]];
    else if (temp.co2[i + 1].typec() == 2) temp.co4[2] = sta.skana[temp.co2[i + 1]];
    else temp.co4[2] = sta.kana[temp.co2[i + 1]];
    return temp.co4[1];
};let tkp2 = ["クレ","エチコ","アコウ","ウノ","ナカサ2"];
analy.cre = (tkp_temp) => { //data2からカナコードを生成-
    if (data2.length < 1) return [];
    [temp.cd2,temp.cd] = [[data2[0].sta[0][0]],new Array()];
    let tkp_ok = sets.tkp ?? false;
    if (tkp_temp == true) tkp_ok = true;
    for (let i = 0;i < data2.length;i++) temp.cd2.push(data2[i].line,data2[i].sta[data2[i].sta.length - 1][0]);
    toho:for (let i = 0;i < temp.cd2.length;i++) {
        if (typeof temp.cd2[i] == 'number') {
            temp.i21 = false;
            if (i > 0 && sta.shinka.indexOf(temp.cd2[i - 1]) != -1) {
                try{
                    temp.cd.push(sta.kana[temp.cd2[i - 1]].sta.find((e) => e[0] == temp.cd2[i])[2] + 'B');
                } catch(e) {
                    if(temp.cd2[i].toString().length == 7 && i + 1 < temp.cd2.length && sta.allskana2.includes(temp.cd2[i + 1])) {
                        temp.cd.push(sta.kana[temp.cd2[i - 1]].sta.find((e) => e[0] == temp.i22)[2] + 'B');
                    }
                } temp.i21 = true;
            } else if (i < temp.cd2.length - 1 && sta.shinka.indexOf(temp.cd2[i + 1]) != -1) {
                try{
                    temp.cd.push(sta.kana[temp.cd2[i + 1]].sta.find((e) => e[0] == temp.cd2[i])[2] + 'B');
                } catch(e){
                    if(temp.cd2[i].toString().length == 7 && i > 0 && sta.allskana2.includes(temp.cd2[i - 1])) {
                        temp.i22 = sta.skana[temp.cd2[i - 1]].sta.find((e) => e[0] == temp.cd2[i])[6];
                        temp.cd.push(sta.kana[temp.cd2[i + 1]].sta.find((e) => e[0] == temp.i22)[2] + 'B');
                    }
                } temp.i21 = true;
            } else if (temp.cd2[i] == 910106 && i > 0 && i < temp.cd2.length - 1 && ((temp.cd2[i - 1] == 'ニツホ' && temp.cd2[i + 1] == "カコシ") || (temp.cd2[i - 1] == "カコシ" || temp.cd2[i + 1] == "ニツホ"))) {
                if (!tkp_ok) temp.cd.push('モシコラ');
                continue;
            } else if (i > 0 && i < temp.cd2.length - 1 && ((temp.cd2[i - 1] == 'オオサ2' && temp.cd2[i + 1] == "カンサ") || (temp.cd2[i + 1] == "オオサ2" && temp.cd2[i - 1] == "カンサ") || (temp.cd2[i + 1] == "オオサ1" && temp.cd2[i - 1] == "オオサ2") || (temp.cd2[i + 1] == "オオサ2" && temp.cd2[i - 1] == "オオサ1"))) {
                if (tkp_ok) continue;
                temp.i41 = sta.kana[temp.cd2[i - 1]].sta.find((e) => e[0] == temp.cd2[i]);
                if (temp.i41[0] != 610130 && temp.i41[0] != 620832) temp.cd.push(temp.i41[2]);//大阪と今宮の場合は接続駅を省略
                continue;
            } if (i < temp.cd2.length - 1 && !isNaN(Number(temp.cd2[i])) && temp.cd2[i + 1].toString().length == 4 && sta.allskana2.includes(temp.cd2[i + 1].toString()) && i > 0 && !isNaN(Number(temp.cd2[i - 1])) && temp.cd2[i - 1].toString().length == 4 && sta.allskana2.includes(temp.cd2[i - 1].toString())) {
                /*console.log("sis");//ここを消すと2番目の私鉄連絡コードが消える
                for (let i2 = 0;i2 < sta.allskana2.length;i2++) {
                    if ((sta.skana2[sta.allskana2[i2]].sta == temp.cd2[i] || sta.skana2[sta.allskana2[i2]].sta2 == temp.cd2[i]) && temp.cd2[i - 1] == sta.skana2[sta.allskana2[i2]].code) temp.cd.push(sta.allskana2[i2]);
                }*/ for (let i2 = 0;i2 < sta.allskana2.length;i2++) {
                    if ((sta.skana2[sta.allskana2[i2]].sta == temp.cd2[i] || sta.skana2[sta.allskana2[i2]].sta2 == temp.cd2[i]) && temp.cd2[i + 1] == sta.skana2[sta.allskana2[i2]].code) temp.cd.push(sta.allskana2[i2]);
                }
                continue;
            } else {if (i > 0 && !isNaN(Number(temp.cd2[i - 1])) && temp.cd2[i - 1].toString().length == 4 && sta.allskana2.includes(temp.cd2[i - 1].toString()) /*&& !(i + 1 < temp.cd2.length && temp.cd2[i + 1].toString().length == 4 && sta.allskana2.includes(temp.cd2[i + 1].toString()))*/) {
                for (let i2 = 0;i2 < sta.allskana2.length;i2++) {
                    if ((sta.skana2[sta.allskana2[i2]].sta == temp.cd2[i] || sta.skana2[sta.allskana2[i2]].sta2 == temp.cd2[i]) && sta.skana2[sta.allskana2[i2]].code == temp.cd2[i - 1]) {
                        //console.log(temp.cd,temp.cd2,sta.allskana2[i2]);
                        if (temp.cd.length > 0 && temp.cd[temp.cd.length - 1].toString().length == 4 && !isNaN(Number(temp.cd[temp.cd.length - 1])) && temp.cd[temp.cd.length - 1] != sta.allskana2[i2]) {
                            if (i > 1 && sta.skana2[temp.cd[temp.cd.length - 1]].sta2 != temp.cd2[i] && sta.skana2[temp.cd[temp.cd.length - 1]].sta != temp.cd2[i] && sta.skana2[temp.cd[temp.cd.length - 1]].sta2 != temp.cd2[i - 2] && sta.skana2[temp.cd[temp.cd.length - 1]].sta != temp.cd2[i - 2]) temp.cd[temp.cd.length - 1] = sta.allskana2[i2];
                            else temp.cd.push(sta.allskana2[i2]);
                        } else if (temp.cd[temp.cd.length - 1].toString().length == 5 && temp.cd[temp.cd.length - 1].charAt(4) == "B") {
                            if (temp.cd.length > 1 && temp.cd[temp.cd.length - 2] == sta.allskana2[i2]);
                            else if (temp.cd.length > 1 && sta.allskana2.indexOf(temp.cd[temp.cd.length - 2]) && sta.skana2[temp.cd[temp.cd.length - 2]].code == sta.skana2[sta.allskana2[i2]].code) {
                                temp.cd.splice(temp.cd.length - 1,0,sta.allskana2[i2]);
                            } else temp.cd.push(sta.allskana2[i2]);
                        } else temp.cd[temp.cd.length - 1] = sta.allskana2[i2];
                        if (temp.cd.length > 1 && temp.cd[temp.cd.length - 1] === temp.cd[temp.cd.length - 2]) temp.cd.pop();
                        continue toho;
                    }
                }
            }
                if (i < temp.cd2.length - 1 && !isNaN(Number(temp.cd2[i])) && temp.cd2[i + 1].toString().length == 4 && sta.allskana2.includes(temp.cd2[i + 1].toString())) {
                for (let i2 = 0;i2 < sta.allskana2.length;i2++) {
                    if ((sta.skana2[sta.allskana2[i2]].sta == temp.cd2[i] || sta.skana2[sta.allskana2[i2]].sta2 == temp.cd2[i]) && sta.skana2[sta.allskana2[i2]].code == temp.cd2[i + 1]) {
                        i++;
                        temp.cd.push(sta.allskana2[i2]);
                        continue toho;
                    }
                }
            }}
            temp.i19 = false;
            if (tkp_ok) {
            if (i < temp.cd2.length - 1 && sta.alltkanam.indexOf(temp.cd2[i + 1]) != -1) {
                for (let i2 = 0;i2 < sta.alltkana.length;i2++) {
                    if (sta.tkana[sta.alltkana[i2]].kana == temp.cd2[i + 1] && sta.tkana[sta.tkana[sta.alltkana[i2]].pair].none == temp.cd2[i]) {
                        //console.log(...temp.cd);
                        if (tkp2.includes(temp.cd2[i + 1])) {
                            if (i > 1 && sta.tkana[sta.alltkana[i2]].b != temp.cd2[i - 1] && !sta.shinka.includes(temp.cd2[i - 1])) temp.cd.push(temp.cd2[i + 1]);
                            else temp.cd.push(sta.alltkana[i2]);
                            temp.i19 = true;
                            break;
                        }
                        if (!(i > 1 && sta.tkana[sta.alltkana[i2]].b == temp.cd2[i - 1])) break;
                        let tkp = [sta.kana[temp.cd2[i - 1]].sta.findIndex(e => e[0] == temp.cd2[i - 2]),sta.kana[temp.cd2[i - 1]].sta.findIndex(e => e[0] == sta.tkana[sta.alltkana[i2]].none),sta.kana[temp.cd2[i - 1]].sta.findIndex(e => e[0] == temp.cd2[i])];
                        if ((tkp[0] < tkp[2] && tkp[1] < tkp[2]) || (tkp[0] > tkp[2] && tkp[1] > tkp[2])) {
                        temp.i19 = true;
                        temp.cd.push(sta.alltkana[i2]);
                    　　//console.log(...temp.cd);
                        break;}
                    }
                }
            } if (i > 0 && sta.alltkanam.indexOf(temp.cd2[i - 1]) != -1) {
                for (let i2 = 0;i2 < sta.alltkana.length;i2++) {
                    if (sta.tkana[sta.alltkana[i2]].kana == temp.cd2[i - 1] && sta.tkana[sta.tkana[sta.alltkana[i2]].pair].none == temp.cd2[i]) {
                        let tkp3 = tkp2.includes(temp.cd2[i - 1]);
                        if ((!tkp3) && (!(temp.cd2.length > i + 1 && sta.tkana[sta.alltkana[i2]].b == temp.cd2[i + 1]))) {
                            if (temp.cd.at(-1) == temp.cd2[i - 1]) temp.cd[temp.cd.length - 1] = temp.cd2[i - 1];
                            else if (temp.cd.at(-1).length == 5);
                            else temp.cd.push(sta.alltkana[i2]);
                            break;
                        };
                        let tkp = new Array(3);
                        //console.log(tkp3,sta.tkana[sta.alltkana[i2]].b == temp.cd2[i + 1]);
                        if (!(tkp3 && sta.tkana[sta.alltkana[i2]].b != temp.cd2[i + 1])) tkp = [sta.kana[temp.cd2[i + 1]].sta.findIndex(e => e[0] == temp.cd2[i]),sta.kana[temp.cd2[i + 1]].sta.findIndex(e => e[0] == sta.tkana[sta.alltkana[i2]].none),sta.kana[temp.cd2[i + 1]].sta.findIndex(e => e[0] == temp.cd2[i + 2])];
                        if (!(tkp3 && sta.tkana[sta.alltkana[i2]].b != temp.cd2[i + 1]) && (tkp[0] < tkp[1] && tkp[0] < tkp[2]) || (tkp[0] > tkp[1] && tkp[0] > tkp[2])) {
                            //console.log(...temp.cd)
                            if (temp.cd2[i - 2] == sta.tkana[sta.alltkana[i2]].none) {
                                if (temp.cd.at(-1) == temp.cd2[i - 1]) temp.cd.splice(temp.cd.length - 1,1,sta.tkana[sta.alltkana[i2]].pair,sta.alltkana[i2]);
                                else if (temp.cd.at(-1) == sta.tkana[sta.alltkana[i2]].pair) temp.cd.push(sta.alltkana[i2]);
                                else temp.cd.push(sta.tkana[sta.alltkana[i2]].pair,sta.alltkana[i2]);
                            } else {
                                if (temp.cd[temp.cd.length - 1] == temp.cd2[i - 1]) temp.cd[temp.cd.length - 1] = sta.alltkana[i2];
                                else temp.cd.push(sta.alltkana[i2]);
                            }
                            //console.log(...temp.cd);
                            break;
                        } else if (tkp3){
                            //console.log(temp.cd2[i - 1],[...temp.cd2],[...temp.cd])
                            //console.log(...temp.cd);
                            if (temp.cd.at(-1) == sta.tkana[sta.alltkana[i2]].pair || (temp.cd.length > 1 && temp.cd.at(-1).length == 5 && temp.cd.at(-2) == sta.tkana[sta.alltkana[i2]].pair)) {
                                if (!(i < 3 || sta.tkana[sta.alltkana[i2]].b == temp.cd2[i - 3])) {
                                    temp.cd[temp.cd.length - 1] = temp.cd2[i - 1];
                                } else {
                                    let tkp = new Array(3);
                                    if (temp.cd2.length > 3 && i > 2) tkp = [sta.kana[temp.cd2[i - 3]].sta.findIndex(e => e[0] == temp.cd2[i - 4]),sta.kana[temp.cd2[i - 3]].sta.findIndex(e => e[0] == sta.tkana[sta.tkana[sta.alltkana[i2]].pair].none),sta.kana[temp.cd2[i - 3]].sta.findIndex(e => e[0] == temp.cd2[i - 2])];
                                    if (temp.cd2.length > 2 && ((tkp[0] < tkp[2] && tkp[1] < tkp[2]) || (tkp[0] > tkp[2] && tkp[1] > tkp[2]))) {
                                        if (temp.cd.length > 0 && temp.cd.at(-1).toString().at(-1) == "B") temp.cd.splice(temp.cd.length - 1,0,sta.alltkana[i2]);
                                        else temp.cd.push(sta.alltkana[i2]);
                                    } else if (temp.cd.length > 1 && temp.cd.at(-1).length == 5 && temp.cd.at(-2) == sta.tkana[sta.alltkana[i2]].pair) temp.cd.splice(temp.cd.length - 2,1,temp.cd2[i - 1]);
                                    else temp.cd[temp.cd.length - 1] = temp.cd2[i - 1];
                                    //console.log(...temp.cd);
                                }
                            } else {
                                if (temp.cd.at(-1) == temp.cd2[i - 1]) temp.cd.pop();
                                else if (temp.cd.length > 1 && temp.cd.at(-1).length == 5 && temp.cd.at(-2) == temp.cd2[i - 1]) temp.cd.splice(temp.cd.length - 2,1);
                                if (temp.cd2.length > i + 1 && temp.cd2[i + 1] != sta.tkana[sta.alltkana[i2]].b && !sta.shinka.includes(temp.cd2[i + 1])) temp.cd.push(temp.cd2[i - 1]);
                                else if (temp.cd.length > 0 && temp.cd.at(-1).length == 5) temp.cd.splice(temp.cd.length - 1,0,sta.alltkana[i2])
                                else temp.cd.push(sta.alltkana[i2]);
                            }
                        } else {
                            //console.log(...temp.cd);
                            if (temp.cd.at(-1) == temp.cd2[i - 1]);
                            else if (temp.cd.at(-1) == sta.tkana[sta.alltkana[i2]].pair) temp.cd.push(sta.alltkana[i2]);
                            else if (tkp2.includes(temp.cd2[i - 1])) temp.cd.push(sta.alltkana[i2]);
                            else temp.cd.push(temp.cd2[i - 1]);
                            //console.log(...temp.cd);
                            break;
                        } break;
                    }
                }
            } } else {
            if (i < temp.cd2.length - 1 && sta.alltkanam.indexOf(temp.cd2[i + 1]) != -1) {
                for (let i2 = 0;i2 < sta.alltkana.length;i2++) {
                    if (sta.tkana[sta.alltkana[i2]].kana == temp.cd2[i + 1] && sta.tkana[sta.tkana[sta.alltkana[i2]].pair].none == temp.cd2[i]) {
                        temp.i19 = true;
                        temp.cd.push(sta.alltkana[i2]);
                        break;
                    }
                }
            } if (i > 0 && sta.alltkanam.indexOf(temp.cd2[i - 1]) != -1) {
                for (let i2 = 0;i2 < sta.alltkana.length;i2++) {
                    if (sta.tkana[sta.alltkana[i2]].kana == temp.cd2[i - 1] && sta.tkana[sta.tkana[sta.alltkana[i2]].pair].none == temp.cd2[i]) {
                        if (temp.cd[temp.cd.length - 1] == temp.cd2[i - 1]) temp.cd[temp.cd.length - 1] = sta.alltkana[i2];
                        else {
                            if (i > 1 && temp.cd[temp.cd.length - 2] == sta.tkana[sta.alltkana[i2]].pair && temp.cd[temp.cd.length - 1].length == 5) {
                                temp.cd.splice(temp.cd.length - 1,0,sta.alltkana[i2]);
                                break;
                            } else if (temp.cd[temp.cd.length - 1] == sta.tkana[sta.alltkana[i2]].pair/* && typeof temp.cd[temp.cd.length - 1] != "number" && ((temp.cd[temp.cd.length - 1].length == 5 && temp.cd[temp.cd.length - 1].charAt(4) == "B") == false)*/) {
                                //if (typeof temp.cd[temp.cd.length - 1] != "number" && ((temp.cd[temp.cd.length - 1].length == 5 && temp.cd[temp.cd.length - 1].charAt(4) == "B") == false)) temp.i19 = true;
                                temp.cd.push(sta.alltkana[i2]);
                            }
                        } break;
                    }
                }
            }
            } if (temp.i19) i++;
            continue;
        } if (temp.cd.at(-1) != temp.cd2[i]) {
            if (!tkp_ok) temp.cd.push(temp.cd2[i]);
            else if (temp.cd2[i] == "オオサ2") {
                let ima = [620832,620506,620831];
                let ima2 = [ima.includes(temp.cd2[i - 1]),ima.includes(temp.cd2[i + 1])];
                let ima3 = "オオサ2";
                if (ima2[0]) {
                    if (temp.cd.length > 0 && temp.cd.at(-1) == "カンサ");
                    else temp.cd.push("カンサ");
                    if (!ima2[1]) {
                        if (temp.cd2[i - 1] == 620832 && (i - 3 < 0)) temp.cd.pop();
                        temp.cd.push("オオサ2");
                    }
                } else if (ima2[1]) {
                    if (temp.cd.length > 0 && temp.cd.at(-1) == "オオサ2") temp.cd.push("カンサ");
                    else temp.cd.push("オオサ2","カンサ");
                    if (temp.cd2[i + 1] == 620832) temp.cd.pop();
                } else if (temp.cd.length > 0 && temp.cd.at(-1) == "オオサ2");
                else temp.cd.push("オオサ2");
            } else if (temp.cd2[i] == "カンサ" && temp.cd.length > 0 && temp.cd.at(-1) == "カンサ") continue;
            else if (temp.cd2[i] == "ニツホ" && temp.cd2[i + 1] == 910106) {
                if (temp.cd2[i - 1] == 910107) temp.cd.push("カコシ");
                else temp.cd.push("ニツホ","カコシ");
            } else if (temp.cd2[i] == "ニツホ" && temp.cd2[i - 1] == 910106) {
                if (temp.cd.at(-1) != "カコシ") temp.cd.push("カコシ");
                if (temp.cd2[i + 1] != 910107) temp.cd.push("ニツホ");
            } else if (temp.cd2[i] == "カコシ" && temp.cd.at(-1) == temp.cd2[i]);
            else if (temp.cd2[i] == "ヒサセソ") {
                if (/^7014(0[1-9]|10)$/.test(temp.cd2[i - 1]) && /^7014(0[1-9]|10)$/.test(temp.cd2[i + 1])) temp.cd.push("ヨサン");
                else if (/^70140[1-9]$/.test(temp.cd2[i - 1])) temp.cd.push("ヨサン","ヒサセソ");
                else if (/^70140[1-9]$/.test(temp.cd2[i + 1])) temp.cd.push("ヒサセソ","ヨサン");
                else temp.cd.push("ヒサセソ");
            } else temp.cd.push(temp.cd2[i]);
            //console.log(...temp.cd);
        }
    }
    temp.yosan = 0;
    temp.osahi = 0; 
    for (let i = 0;i < temp.cd.length;i++) { //予讃線関連のカナコード変更
        if (temp.cd[i] == "ヨサン") {
            temp.yosan++;
            temp.yosan3 = [];
            temp.yosan2 = data2.filter((e) => e.line == "ヨサン")?.[temp.yosan - 1];
            if (temp.yosan2 == void 0) continue;
            if (temp.yosan2.sta[temp.yosan2.sta.length - 1][4] - temp.yosan2.sta[0][4] > 0) {
                if (temp.yosan2.sta.findIndex((e) => e[0] == 701455) != -1) temp.yosan3.push("ヨサン");
                if (temp.yosan2.sta.findIndex((e) => /701492|701493|701494/.test(e[0])) != -1) temp.yosan3.push("ヨサン2");
                if (temp.yosan2.sta.findIndex((e) => /701503|701502/.test(e[0])) != -1) temp.yosan3.push("ウチコ");
                if (temp.yosan2.sta.findIndex((e) => e[0] == 701501) != -1 && temp.yosan2.sta.findIndex((e) => e[0] == 701464) != -1) temp.yosan3.push("ヨサン3");
                if (temp.yosan2.sta.findIndex((e) => e[0] == 701481) != -1) temp.yosan3.push("ヨサン");
                if (temp.yosan3.length == 0) temp.yosan3.push("ヨサン");
            } else {
                if (temp.yosan2.sta.findIndex((e) => e[0] == 701481) != -1) temp.yosan3.push("ヨサン");
                if (temp.yosan2.sta.findIndex((e) => e[0] == 701501) != -1 && temp.yosan2.sta.findIndex((e) => e[0] == 701464) != -1) temp.yosan3.push("ヨサン3");
                if (temp.yosan2.sta.findIndex((e) => /701503|701502/.test(e[0])) != -1) temp.yosan3.push("ウチコ");
                if (temp.yosan2.sta.findIndex((e) => /701492|701493|701494/.test(e[0])) != -1) temp.yosan3.push("ヨサン2");
                if (temp.yosan2.sta.findIndex((e) => e[0] == 701455) != -1) temp.yosan3.push("ヨサン");
                if (temp.yosan3.length == 0) temp.yosan3.push("ヨサン");
            } //console.log(temp.yosan3);
            temp.cd = temp.cd.slice(0,i).concat(temp.yosan3,temp.cd.slice(i + 1,temp.cd.length));
            i += temp.yosan3.length - 1;
        } else if (/ヨサンム|ヨサンイ/.test(temp.cd[i])) {
            temp.cd[i] = "ヨサン";
        } else if (/^オサヒ$/.test(temp.cd[i])) {
            //console.log(JSON.stringify(temp.cd));
            temp.osahi++;
            temp.osahi3 = [];
            temp.osahi2 = data2.filter((e) => e.line == "オサヒ")[temp.osahi - 1];
            temp.osahi4 = {
                fst:sta.kana["オサヒ"].sta.findIndex((e) => e[0] == temp.osahi2.sta[0][0]),
                fin:sta.kana["オサヒ"].sta.findIndex((e) => e[0] == temp.osahi2.sta[temp.osahi2.sta.length - 1][0]),
                i1:sta.kana["オサヒ"].sta.findIndex((e) => e[0] == 610917),//放出
                i2:sta.kana["オサヒ"].sta.findIndex((e) => e[0] == 610918),//鴫野
            }; if (temp.osahi2.sta[temp.osahi2.sta.length - 1][4] - temp.osahi2.sta[0][4] > 0) {
                if (temp.osahi4.fst < temp.osahi4.i1) temp.osahi3.push("オサヒ");
                if (temp.osahi4.fst <= temp.osahi4.i1 && temp.osahi4.fin >= temp.osahi4.i2) temp.osahi3.push("カタマ");
                if (temp.osahi4.fst <= temp.osahi4.i2 && temp.osahi4.fin > temp.osahi4.i2) temp.osahi3.push("オサヒ2");
            } else {
                if (temp.osahi4.fst > temp.osahi4.i2) temp.osahi3.push("オサヒ2");
                if (temp.osahi4.fst >= temp.osahi4.i2 && temp.osahi4.fin <= temp.osahi4.i1) temp.osahi3.push("カタマ");
                if (temp.osahi4.fst >= temp.osahi4.i1 && temp.osahi4.fin < temp.osahi4.i1) temp.osahi3.push("オサヒ");
                else if (temp.osahi4.i1 >= temp.osahi4.fst && temp.osahi4.fin == 0) temp.osahi3.push("オサヒ");
                //console.log("22222222222222222");
            } temp.cd = temp.cd.slice(0,i).concat(temp.osahi3,temp.cd.slice(i + 1,temp.cd.length));
            //console.log(JSON.stringify(temp.cd));
            i += temp.osahi3.length - 1;
        }
    } for (let i = 0;i < temp.cd.length;i++) {
        if (temp.cd[i] == "ヨサン9") {
            if (i > 0 && temp.cd[i - 1] == "ヨサン") {
                temp.cd.splice(i,1);
                i--;
            } else if (i < temp.cd.length - 1 && temp.cd[i + 1] == "ヨサン") {
                temp.cd.splice(i,1);
                i--;
            } else temp.cd[i] = "ヨサン";
        } else if (temp.cd[i] == "ヨサン") {
            if (i > 0 && temp.cd[i - 1] == "ヨサン") {
                temp.cd.splice(i,1);
                i--;
            }
        } else if (temp.cd[i] == "カタマ") {
            if (i > 0 && temp.cd[i - 1] == "カタマ") {
                temp.cd.splice(i,1);
                i--;
            }
        }
    } if (temp.cd.length > 1 && sta.allskana2.includes(temp.cd[1]) && sta.allskana2.includes(temp.cd[0]) && sta.skana2[temp.cd[0]].code == sta.skana2[temp.cd[1]].code) {
        temp.cd.shift();
    } if (temp.cd.length > 2 && sta.allskana2.includes(temp.cd[temp.cd.length - 1]) && sta.allskana2.includes(temp.cd[temp.cd.length - 2]) && sta.skana2[temp.cd[temp.cd.length - 1]].code == sta.skana2[temp.cd[temp.cd.length - 2]].code) {
        temp.cd.pop();
    } return temp.cd;
};f.reverse = () => { //発着反転を実施した場合
    if (typeof hosei !== "undefined" && hosei.tf) hosei.f.save();
    if (data2.length < 1) {
        info.reset();
        info.add(0,'経路が未入力です。');
        info.display();
    } temp.cr = analy.cre().reverse().join('-');
    f.set(data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1][1],data2[0].sta[0][1],temp.cr);
    f.kana();
    guide.reset();
    if (typeof hosei !== "undefined" && hosei.tf) {
        hosei.d.reverse();
        hosei.f.load();
    }
};function changeptype () {
    ptype = document.getElementById("ptype").options[document.getElementById("ptype").selectedIndex].value - 0;
    if (ptype == 9) {
        grouptype.tf = true;
        document.getElementById("ptype_nyuryoku").style.display = "inline";
    } else {
        grouptype.tf = false;
        document.getElementById("ptype_nyuryoku").style.display = "none";
        document.getElementById("member_nyuryoku").style.display = "none";
    }
};
//analy.f(440101,0,'トウホ-441001');//analy.f(440101,431201,'トウホ-441001-ソウフ2');//analy.f(440101,441001,'トウホ',0);
/*
url.f.cre = () => {
    if (data2.length == 0) {
        info.reset();
        info.add(0,"経路が未入力です。");
        info.display();
        return '';
    } //url.t = `fst=${encodeURI(data2[0].sta[0][0])}&fin=${encodeURI(data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1][0])}&kana=${encodeURI(analy.cre().join('-'))}&pt=${ptype}&t1=${taneki[0]}&t2=${taneki[1]}`;
    url.t = `fst=${encodeURI(data2[0].sta[0][0])}&fin=${encodeURI(data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1][0])}&kana=${encodeURI(analy.cre().join('-'))}&t=${cretype()}`;
    if (typeof gakunyu !== 'undefined' && gakunyu.tf) url.t += `&g=${encodeURI(gakunyu.f.param.cre())}`;
    [url.t3,url.t2,url.t] = [`${url.d}?${url.t}`,`${url.d}?${dEncode(url.t)}`,`${url.d}?data=${dEncode(url.t)}`]
    return url.t;
};url.f.ana = () => {
    let urlparams = new URLSearchParams(window.location.search);
    if (urlparams == '') return '';
    if (urlparams.get('data') != null) {
        history.replaceState('','','?' + dDecode(urlparams.get('data')));
        urlparams = new URLSearchParams(window.location.search);
    } else if (urlparams.get('fst') != null);
    else if (urlparams.size == 1) {
        let urlparams2 = [];
        for(let param of urlparams) urlparams2 = param[0];
        history.replaceState('','','?' + dDecode(urlparams2));
        urlparams = new URLSearchParams(window.location.search);
    } info.reset();
    try {
        temp.typedata = decodeURI(urlparams.get('t'));
        if (temp.typedata != undefined) settype(temp.typedata);
        else {
            ptype = decodeURI(urlparams.get('pt'));
            taneki = [false,false];
            if (urlparams.get('t1') == 'true') {
                taneki[0] = true;
                document.getElementById("taneki0").checked = true;
            } if (urlparams.get('t2') == 'true') {
                taneki[1] = true;
                document.getElementById("taneki1").checked = true;
            } document.getElementById("ptype").querySelector(`option[value="${ptype}"]`).selected = true;
        } analy.f(decodeURI(urlparams.get('fst')),decodeURI(urlparams.get('fin')),decodeURI(urlparams.get('kana')).toUpperCase().replace(/\s+/g,'-'),0);
        temp.gakunyu_data = decodeURI(urlparams.get('g'));
        if (temp.gakunyu_data != void 0 && typeof gakunyu != "undefined") {
            temp.gakunyu_data = temp.gakunyu_data.split("_");
            if (temp.gakunyu_data.length == 4) {
                [document.getElementById("gakunyu_kiro").value,document.getElementById("gakunyu_fare").value,document.getElementById("gakunyu_destname").value,document.getElementById("gakunyu_destcode").value] = [temp.gakunyu_data[0] - 0,temp.gakunyu_data[1] - 0,temp.gakunyu_data[2],temp.gakunyu_data[3]];
                document.getElementsByClassName("gakunyu_tf")[0].checked = true;
                gakunyu.f.tf.change(true);
                gakunyu.f.dom.open();
            }
        } history.replaceState('','','./');//クエリパラメータの削除(アドレス欄が煩雑とするのを避けるため)
        info.add(0,"ｸｴﾘﾊﾟﾗﾒｰﾀに設定されたｶﾅｺｰﾄﾞを読み込みました。");
    } catch (e) {
        info.add(0,"不正なｶﾅｺｰﾄﾞがｸｴﾘﾊﾟﾗﾒｰﾀに設定されています。");
    } info.display();
};url.f.mail = () => {
    [address,ccAddress,subject,body] = ['','',url.subject,url.t];
    open(`mailto:${address}?cc=${ccAddress}&subject=${subject}&body=${body}`);
};url.f.line = () => {
    if (url.t == '') {
        alert('経路が入力されていないため共有できません');
        return 0;
    } else {
        if (navigator.userAgent.match(/iPhone|Android.+Mobile/)) {
            open(`https://line.me/R/msg/text/${url.subject}%0D%0A${url.t3}`);
        } else open(`https://line.me/R/msg/text/${url.t2}`);
        //open(`https://line.me/R/share?text=${url.subject}%0D%0A${url.t2}`);
    }
};url.f.share = () => {
    if (url.t == '') {
        alert('経路が入力されていないため共有できません');
        return false;
    } else {
        share(url.subject,'',url.t3);
    }
};url.f.exp = () => {
    document.getElementById("url").style.display = "inline";
    url.t = url.f.cre();
    if (url.t == "") {
        info.reset();
        info.add(0,"経路が入力されていないため共有できません");
        info.display();
        return false;
    }
    document.getElementById("inputurl").value = url.t3;
    document.getElementById("textareaurl").value = url.t3;
    if (getinfo.tf) url.subject2 = encodeURI(`${getinfo.f.cre()}\n`);
    else url.subject2  = "";
    url.subject = encodeURI(`${data2[0].sta[0][1]}→${data2[data2.length - 1].sta[data2[data2.length - 1].sta.length - 1][1]}`);
};url.f.back = () => {
    document.getElementById("url").style.display = "none";
};url.f.copy = () => {
    navigator.clipboard.writeText(url.t3);
};*/function dEncode(text){
    return btoa(encodeURIComponent(text)).replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");;
};function dDecode(text){
    return decodeURIComponent(atob(text).replace(/-/g, "+").replace(/_/g, "/"));
};kaitaichi.change = () => {
    if (document.getElementById("kaitaichi").checked) kaitaichi.m = true;
    else kaitaichi.m = false;
};yano.change = () => {
    yano.m = (document.getElementById("yano").checked) ? true : false;
};
exp.keiyu = (v) => { //簡易自動印字生成
    if (v == undefined && data2.length == 0) return [];//未入力の時を弾く
    if (v == undefined) temp.i52 = analy.cre();
    else temp.i52 = v;
    temp.i51 = [];
    for (let i = 0;i < temp.i52.length;i++) {
        //console.log(JSON.parse(JSON.stringify(temp.i52)),JSON.parse(JSON.stringify(temp.i51)));
        temp.i52[i] = temp.i52[i].toString();
        //console.log(temp.i52[i]);
        if (temp.i52[i].typec() == 1) {
            //if (sta.tkana[temp.i52[i]].name.split('線')[1] == sta.tkana[temp.i52[i]].sta[0][1])
            try {
                if (sta.tkana[sta.tkana[temp.i52[i]].pair].none == sta.tkana[temp.i52[i]].sta[0][0]) temp.i51.push(sta.tkana[temp.i52[i]].sta[1][1]);
                else temp.i51.push(sta.tkana[temp.i52[i]].sta[sta.tkana[temp.i52[i]].sta.length - 2][1]);
            } catch (e) {
                continue;
            }
        } else if (temp.i52[i].typec() == 2) {
            temp.i53 = [sta.skana[sta.skana2[temp.i52[i]].code].name3,sta.skana[sta.skana2[temp.i52[i]].code].sta.find((e) => e[0] == sta.skana2[temp.i52[i]].sta2)[1]];
            if ((i == 0 || temp.i52[i - 1].typec() == 2) && !(temp.i52.length - 1 > i && temp.i52[i + 1].typec() == 2)) temp.i51.push(temp.i53[0],temp.i53[1]);
            else if (temp.i52.length - 1 > i && temp.i52[i - 1].typec() == 2 && temp.i52[i + 1].typec() == 2) temp.i51.push(temp.i53[1]);
            else if (temp.i52.length - 1 == i || temp.i52[i + 1].typec() == 2) temp.i51.push(temp.i53[1],temp.i53[0]);
        } else if (temp.i52[i].typec() == 0) {
            if (temp.i52[i].types() == 2) {
                if (temp.i52[i].charAt(4) == 'B') temp.i52[i] = temp.i52[i].substring(0,4);
                if (i > 0 && temp.i52[i - 1].typec() == 0) {
                    try {
                        temp.i51.push(sta.kana[temp.i52[i - 1]].sta.find((e) => e[2] == temp.i52[i])[1]);
                    } catch (e) {
                        if (temp.i52[i - 1] == "ホクリ" && i < temp.i52.length - 1) temp.i51.push("東海", sta.kana[temp.i52[i + 1]].sta.find((e) => e[2] == temp.i52[i])[1])
                    }
                } else if (temp.i52.length - 1 > i && temp.i52[i + 1].toString().typec() == 0) temp.i51.push(sta.kana[temp.i52[i + 1]].sta.find((e) => e[2] == temp.i52[i])[1]);
            } else {
                //console.log(1145149191810,i);
                if (temp.i52[i] == "ヨサン2" || temp.i52[i] == "ヨサン3");
                else if (temp.i52[i] == "ウチコ") temp.i51.push("内子線");
                else if (temp.i52[i] == "オサヒ2") {
                    if (i > 1 && temp.i52[i - 2] == "オサヒ" && temp.i52[i - 1] == "カタマ") {
                        temp.i51.pop();
                        temp.i52[i] = "オサヒ";
                    } else if (i < temp.i52.length - 2 && temp.i52[i + 2] == "オサヒ" && temp.i52[i + 1] == "カタマ") i++;
                    else temp.i51.push("おおさか東");
                } else temp.i51.push(sta.kana[temp.i52[i]].name3);
            }
        }
    } temp.i52 = [];
    for (let i = 1; i < temp.i51.length; i++) { //ここらで重複する印字を消去
        if (temp.i51[i - 1] == "") continue;
        else if (temp.i51[i - 1] != temp.i51[i]) temp.i52.push(temp.i51[i - 1]);
        else if (/^成田線$|^香椎線$|^函館線$/.test(temp.i51[i - 1])) temp.i52.push(temp.i51[i - 1]);
    } if ((temp.i52[temp.i52.length - 1] != temp.i51[temp.i51.length - 1] || /^成田線$|^香椎線$|^函館線$/.test(temp.i51.at(-1))) && temp.i51.at(-1) != "") temp.i52.push(temp.i51[temp.i51.length - 1]);
    temp.i52 = `-${temp.i52.join("-")}-`;
    for (let i = 0;i < exp.sk.length; i++) {
        temp.i61 = new RegExp(exp.sk[i][1],'g');/*.replaceAll('(','\\(').replaceAll(')','\\)')*/
        temp.i52 = temp.i52.replaceAll(temp.i61,exp.sk[i][0]);
    } if ("c" in temp && "t" in temp.c) { 
        for (let i = 0;i < exp.sk2.length; i++) {
            if (temp.c.t[exp.sk2[i][2]][9] == false) continue; 
            temp.i61 = new RegExp(exp.sk2[i][1],'g');/*.replaceAll('(','\\(').replaceAll(')','\\)')*/
            temp.i52 = temp.i52.replaceAll(temp.i61,exp.sk2[i][0]);
        } for (let i = 0;i < exp.sk3.length;i++) {
            if (temp.c.t2[exp.sk3[i][2]] == false) continue;
            temp.i61 = new RegExp(exp.sk3[i][1],'g');/*.replaceAll('(','\\(').replaceAll(')','\\)')*/
            temp.i52 = temp.i52.replaceAll(temp.i61,exp.sk3[i][0]);
        }
    }
    temp.i52 = temp.i52.split("-");
    temp.i52.shift();
    temp.i52.pop();
    return temp.i52;
};exp.keiyu_hyoji = () => {
    temp.i52 = exp.keiyu();
    document.getElementById("keiyumoji_text").value = temp.i52.join('・');
    document.getElementsByClassName("keiyumoji")[0].innerHTML = temp.i52.join('').length;
    if (temp.i52.length == 0) document.getElementsByClassName("keiyumoji")[1].innerHTML = 0;
    else document.getElementsByClassName("keiyumoji")[1].innerHTML = temp.i52.length - 1;
};exp.sk = [
    //特殊経由線印字補正
    ["-柏崎-","-東柏崎-"],
    ["-酒井-","-酒々井-"],
    ["-三河-","-三河島-"],
    ["-花岡-","-周防花岡-"],
    ["-原田-","-筑前山家-"],
    ["-小野-","-\\(中\\)小野-"],
    //新幹線乗換駅印字補正
    ["-新函館-","-新函館北斗-"],
    ["-奥津軽-","-奥津軽いまべつ-"],
    ["-沼宮内-","-いわて沼宮内-"],
    ["-くりこま-","-くりこま高原-"],
    ["-福島-","-\\(北\\)福島-"],
    ["-郡山-","-\\(北\\)郡山-"],
    ["-山形幹-","-山形新幹線-"],
    ["-かみ温泉-","-かみのやま温泉-"],
    ["-さくら-","-さくらんぼ東根-"],
    ["-本早稲田-","-本庄早稲田-"],
    ["-黒部宇奈-","-黒部宇奈月温泉-"],
    ["-越前たけ-","-越前たけふ-"],
    ["-筑後船小-","-筑後船小屋-"],
    ["-川内-","-(鹿)川内-"],
    ["-鹿児島中-","-鹿児島中央-"],
    //路線名短縮
    ["-東海-","-東海道-"],
    ["-和歌-","-和歌山線-"],
    ["-加古-","-加古川線-"],
    ["-福知-","-福知山線-"],
    ["-おおさ東-","-おおさか東-"],
    ["-陸東-","-陸羽東-"],
    ["-陸西-","-陸羽西-"],
    ["-磐東-","-磐越東-"],
    ["-磐西-","-磐越西-"],
    ["-御殿-","-御殿場線-"],
    ["-篠井-","-篠ノ井線-"],
    ["-越北-","-越美北線-"],
    ["-大阪環-","-大阪環状-"],
    ["-関西空港-","-関西空港線-"],
    ["-宮崎空港-","-宮崎空港線-"],
    /*//新幹線分岐駅通過の特例temp.c.tへ要参照*/
]; exp.sk2 = [
    ["-新幹線-$1","-新幹線-上野-東北-(常磐|三河島|三河)-",0],
    ["-$1-新幹線-","-(常磐|三河島|三河)-東北-上野-新幹線-",0],
    ["-新幹線-信越-","-新幹線-長岡-信越-",1],
    ["-信越-新幹線-","-信越-長岡-新幹線-",1],
    ["-山形幹-仙山-","-山形幹-山形-奥羽-仙山-",2],
    ["-仙山-山形幹-","-仙山-奥羽-山形-山形幹-",2],
    ["-山形幹-左沢線-","-山形幹-山形-奥羽-左沢線-",3],
    ["-左沢線-山形幹-","-左沢線-奥羽-山形-山形幹-",3],
    ["-新幹線-水郡-","-新幹線-(\(北\))?郡山-東北-水郡-",4],
    ["-水郡-新幹線-","-水郡-東北-(\(北\))郡山-新幹線-",4],
    ["-新幹線-烏山線-","-新幹線-宇都宮-東北-烏山線-",5],
    ["-烏山線-新幹線-","-烏山線-東北-宇都宮-新幹線-",5],
    ["-新幹線-中央西-","-新幹線-名古屋-東海道?-中央西-",6],
    ["-中央西-新幹線-","-中央西-東海道?-名古屋-新幹線-",6],
    ["-新幹線-伯備-","-新幹線-岡山-山陽-伯備-",7],
    ["-伯備-新幹線-","-伯備-山陽-岡山-新幹線-",7],
    ["-新幹線-$1-","-新幹線-岡山-山陽-(大多羅|赤穂線?)-",8],
    ["-$1-新幹線-","-(大多羅|赤穂線?)-山陽-岡山-新幹線-",8],
    ["-新幹線-西浦上-","-新幹線-長崎-長崎線-西浦上-",9],
    ["-西浦上-新幹線-","-西浦上-長崎線-長崎-新幹線-",9],
    ["-新幹線-三角線-","-新幹線-熊本-鹿児島線-三角線-",10],
    ["-三角線-新幹線-","-三角線-鹿児島線-熊本-新幹線-",10]
]; exp.sk3 = [
    ["-新幹線-日豊","-新幹線-小倉-(鹿児島線-)?日豊-",0],
    ["-日豊-新幹線-","-日豊-(鹿児島線-)?小倉-新幹線-",0],
    ["-新幹線-矢野-","-新幹線-広島-山陽-(呉線|矢野)-",1],
    ["-矢野-新幹線-","-(呉線|矢野)-山陽-広島-新幹線-",1],
    ["-新幹線-湖西-","-新幹線-京都-東海道?-湖西-",2],
    ["-湖西-新幹線-","-湖西-東海道?-京都-新幹線-",2],
    ["-新幹線-篠栗線-","-新幹線-博多-鹿児島線-篠栗線-",3],
    ["-篠栗線-新幹線-","-篠栗線-鹿児島線-博多-新幹線-",3],
    ["-新幹線-中央東-","-新幹線-東京-(東北-)?-中央東-",4],
    ["-中央東-新幹線-","-中央東-(東北)?-東京-新幹線-",4]
];exp.nyuryoku = () => {
    if (data2.length == 0) return '';
    temp.i52 = data2[0].sta[0][1];
    for (let i = 0;i < data2.length;i++) {
        if (data2[i].line.toString().typec() == 2) temp.i52 += `\n　　　　${sta.skana[data2[i].line.toString()].name}`;
        else temp.i52 += `\n　　　　${sta.kana[data2[i].line.toString()].name}`;
        temp.i52 += `\n${data2[i].sta[data2[i].sta.length - 1][1]}`;
    } return temp.i52;
};
function tohalf(str) {// 全角英数字を半角に変換
    str = str.replace(/[Ａ-Ｚａ-ｚ０-９]/g, function(s) {
        return String.fromCharCode(s.charCodeAt(0) - 0xFEE0);
    });return str;
};function tofull(str) {// 半角英数字を全角に変換
    if (typeof str == "number") str = str.toString();
    str = str.replace(/[A-Za-z0-9]/g, function(s) {
        return String.fromCharCode(s.charCodeAt(0) + 0xFEE0);
    });return str;
} window.onload = () => {
    //url.f.ana();
    /*
    shkey.tf = localStorage.getItem("shkey") ?? true;
    if (shkey.tf == "true") shkey.tf = true;
    else {
        shkey.tf = false;
        document.getElementById("shkey_ok").checked = false;
    }
    localStorage.setItem("shkey", shkey.tf);
    sets = localStorage.getItem("sets") ?? "und";
    if (sets === "und") sets = {r:true,mr_seni:true,dst:false};
    else {
        try {a
            sets = JSON.parse(sets);
        } catch (e) {
            console.log("設定情報読み込み失敗");
        }
    } if (!"r" in sets || sets.r == void 0) sets.r = true;
    if (!"mr_seni" in sets || sets.mr_seni == void 0) sets.mr_seni = true;
    if (!"dst" in sets|| sets.dst == void 0) sets.dst = false;
    localStorage.setItem("sets",JSON.stringify(sets));
    if (!sets.r) document.getElementById("sets_r").checked = false;
    if (!sets.mr_seni) document.getElementById("mr_seni").checked = false;
    if (sets.dst == true) document.getElementById("sets_dst").checked = true;*/
}; let setsf = {};
setsf.wr = (v,v2) => {
    sets[v] = v2;
}
function settype (v) {
    if (v == undefined) return false;
    else v = v.toString();
    temp.st =  v.split('p');
    ptype = temp.st[0] - 0;
    temp.st = temp.st[1].split("");
    if (temp.st.length < 4) return false;
    else if (temp.st.length == 4) temp.st.push(0,1);
    else if (temp.st.length == 5) temp.st.push(1);
    [taneki[0],taneki[1],hosei70,yano.m,k114.ok,k114.ok2] = [ntf(temp.st[0]),ntf(temp.st[1]),ntf(temp.st[2]),ntf(temp.st[3]),ntf(temp.st[4]),ntf(temp.st[5])];
};function cretype () {
    temp.st = new Array(2);
    temp.st[0] = ptype.toString();
    temp.st[1] = `${tfn(taneki[0])}${tfn(taneki[1])}${tfn(hosei70)}${tfn(yano.m)}${tfn(k114.ok)}${tfn(k114.ok2)}`;
    return temp.st.join("p");
};function ntf (r) {
    if (r == "1") return true;
    else return false;
};function tfn (r) {
    if (r) return "1";
    else return "0";
};function rtf (r) {//trueとfalseを反転
    if (r) return false;
    else return true;
};
//edit.jsの一部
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
let j = {f:{},t:{},l:[]};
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
        if (data2[i].line == "オオサ2") {
            if (data2[i]?.hkana != void 0){
                if (i > 0 && data2[i - 1].line == "カンサ") {
                    if (/^620506$|^620831$/.test(data2[i].sta[0][0]) && /^620506$|^620831$/.test(j.l.at(-1)[0])) {
                        j.l.pop();
                        if (/^610130$|^61050[1-7]$/.test(data2[i].sta.at(-1)[0])) j.l.push([620831]);
                    }
                } if (i + 1 < data2.length && data2[i + 1].line == "カンサ") {
                    if (/^620506$|^620831$/.test(data2[i].sta.at(-1)[0])) {
                        if (/^610130$|^61050[1-7]$/.test(data2[i].sta[0][0])) j.l.push([620831]);
                        continue;
                    }
                } 
            } else {
                if (data2[i].sta[0][0] == 610130) {
                    if (/^620832$|^620506$|^620831$/.test(data2[i].sta.at(-1)[0])) {
                        j.t.osai = data3.findIndex(e => e[0] == 620831);
                        if (j.t.osai > 2 && data3[j.t.osai - 2][0] == 620832) {
                            if (data3[j.t.osai][0] == 610506 || j.t.osai == data3.length - 1) { //610506は寺田町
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
                            if (j.l.at(-1)[0] == 620506) j.l.pop();
                            if (j.l.at(-1)[0] == 620831 && data2[j.t.osai2].line == "カンサ") j.l.pop();
                            if (j.l.at(-1)[0] != 620832) j.l.push([620832]);
                            if (data3[j.t.osai][0] == 610506 || j.t.osai == data3.length - 1) { //610506は寺田町
                               j.l.push([610501]); //(環)福島 
                            } else j.l.push([620832]); //今宮
                            j.l.push([610130]);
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
            if (i + 1 < data2.length && data2[i].hkana == data2[i + 1].line) continue;
        } else if (sta.tj[data2[i].line] != void 0) {
            if (data2[i].sta.length == sta.kana[data2[i].line].sta.length) {
                j.l.push([sta.tj[data2[i].line]]);
            }
        } else if (sta.shinka.includes(data2[i].line)) {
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
                        if (j.l.length > 0 && j.l.at(-1)[0] == temp.c.t[i3][9][0]) j.l[j.l.length - 1] = [temp.c.t[i3][9][1]]
                        else j.l.push([temp.c.t[i3][9][1]]);
                        break;
                    }
                }
            }
            j.t.i5 = sta.bk.find(e => e[3].includes(data2[i].sta[0][0]));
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
                if (Array.isArray(j.t.isj)) j.l.push([j.t.isj[2]]);
                j.t.i1 = ""; 
                if (i2 - 2 == 0) j.t.i1 = sta.bk.find(e => ((e[0] == data2[i].sta[i2 - 2][0] && e[1] == data2[i].sta[i2][0]) || (e[1] == data2[i].sta[i2 - 2][0] && e[0] == data2[i].sta[i2][0])));
                else if (i2 - 3 == 0) j.t.i1 = sta.bk.find(e => ((e[0] == data2[i].sta[i2 - 3][0] && e[1] == data2[i].sta[i2][0]) || (e[1] == data2[i].sta[i2 - 3][0] && e[0] == data2[i].sta[i2][0])));
                else if (i2 == data2[i].sta.length - 1) j.t.i1 = sta.bk.find(e => ((e[0] == data2[i].sta[i2 - 2][0] && e[1] == data2[i].sta[i2][0]) || (e[1] == data2[i].sta[i2 - 2][0] && e[0] == data2[i].sta[i2][0]) || (i2 > 2 && e[0] == data2[i].sta[i2 - 3][0] && e[1] == data2[i].sta[i2][0]) || (i2 > 2 && e[1] == data2[i].sta[i2 - 3][0] && e[0] == data2[i].sta[i2][0])));
                if (Array.isArray(j.t.i1)) {
                    j.t.i2 = [sta.kana[j.t.i1[2]].sta.findIndex(e => e[0] == j.t.i1[0]),sta.kana[j.t.i1[2]].sta.findIndex(e => e[0] == j.t.i1[1])];
                    j.t.i3 = JSON.parse(JSON.stringify(sta.kana[j.t.i1[2]].sta)).slice(j.t.i2[0] + 1,j.t.i2[1]);
                    j.t.i4 = [...new Array(j.t.i3.length)].map((_,ir) => j.t.i3[ir][0]);
                    if (getIsDuplicate(j.t.d32,j.t.i4).length > 0) {
                        if (data2[i].sta[0][0] == j.t.i1[0] || data2[i].sta[0][0] == j.t.i1[1]);
                        else j.l.push([(j.t.m) ? j.t.i1[0] : j.t.i1[1]]);
                        j.l.push(data2[i].sta[i2 - 1]);
                        if (i2 == data2[i].sta.length - 1);
                        else j.l.push(data2[i].sta[i2]);
                    }
                }
            } for (let i3 = 1;i3 < temp.c.t.length;i3++) {
                if (temp.c.tt[i3]) {
                    if (temp.c.t[i3][9][0] == data2[i].sta.at(-1)[0] && temp.c.t[i3][9][1] == data2[i].sta.at(-2)[0]) {
                        j.l.push([temp.c.t[i3][9][1]]);
                        continue jfor;
                    }
                }
            } if (data2[i].line == "シンカ") {
                if (!j.t.shk[0] && j.t.shk[1] && data2[i].sta.at(-1)[0] != 440131) {
                    j.l.push([440131]);
                    j.shsc.push([440131,data2[i].sta.at(-1)[0]]);
                } else if (j.t.shk[0] && j.t.shk[1]) j.shsc.push([data2[i].sta[0][0],data2[i].sta.at(-1)[0]]);
                if (i == data2.length - 1 && j.t.shk[1] && !(data2[i].sta.at(-1)[0] == 440131 && !j.t.shk[0])) j.l.push(data2[i].sta.at(-1));
            }
            j.t.i5 = sta.bk.find(e => e[3].includes(data2[i].sta.at(-1)[0]));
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
                j.l[j.l.length - 2] == [441010];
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
            else if (/^トホシ$|^シヨシ$|^ホクシ$/.test(data2[i].line) && temp.c.k70[j.t.k70i][1][0] == 442207) {
                j.l.push([441010],[442203],[442207]);
                i = j.t.k70i2 - 1;
                j.t.k70i++;
                continue;
            } else j.l.push([temp.c.k70[j.t.k70i][0][0]]);
            if (/^トホシ$|^シヨシ$|^ホクシ$/.test(data2[j.t.k70i2].line) && temp.c.k70[j.t.k70i][0][0] == 442207) {
                if (j.l.length == 0 || j.l.at(-1)[0] != 442207) j.l.push([442207]);
                j.l.push([442203],[441010]);
                i = j.t.k70i2 - 1;
                j.t.k70i++;
                continue;
            }
            j.t.i7 = j.t.i6[3].filter(e => typeof e == "number");
            if (j.t.re) j.t.i7 = j.t.i7.reverse();
            if (j.t.i7.length > 0) j.l.push(...[...new Array(j.t.i7.length)].map((_,ir) => [j.t.i7[ir]]));
            
            if (j.t.re && ((data2[j.t.k70i2].line == j.t.i6[3][0] && data2[j.t.k70i2].sta.at(-1)[0] != temp.c.k70[j.t.k70i][1][0]) || (j.t.re == false && data2[j.t.k70i2].line == j.t.i6[3].at(-1) && data2[j.t.k70i2].sta.at(-1)[0] != temp.c.k70[j.t.k70i][1][0])));
            else j.l.push([temp.c.k70[j.t.k70i][1][0]]);
            j.t.k70i++;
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
    "ネキシ":421410,
    "コテン":521410,
    "サクラ":621701,
    "アコウ":611103,
    "クレ":801515,
    "ウへ":802015,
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
//edit.jsここまで
let sc = {};
let re = [];
sc.f = (v,m) => {
    re = [];
    if(v.length > 10000) return {}; //あまりに長い場合は処理しない
    if (Array.isArray(v) == false) v = v.split(/・|ー|、/g);
    if (v.length > 100) v.length = 100; //最大個数を100個に制限
    toho:for (let i = 0;i < v.length;i++) {
        for (let i2 = 0;i2 < temp.haifun.length;i2++) {
            temp.hai2 = temp.haifun[i2].split(/・|ー/);
            if (v[i] == temp.hai2[0] && i + 1 < v.length && v[i + 1] == temp.hai2[1]) {
                v[i] = temp.haifun[i2];
                v.splice(i + 1,1);
                break;
            }
        }
        if (v[i] == "あしかがフラワ" && i + 2 < v.length && v[i + 1] == "パ" && v[i + 2] == "ク") {
            v[i] = "あしかがフラワーパーク";
            v.splice(i + 1,2);
        } else if (v[i] == "スペー" && i + 2 < v.length && v[i + 1] == "スワ" && v[i + 2] == "ルド") {
            v[i] = "スペースワールド";
            v.splice(i + 1, 2);
        }
        if (v[i] == "") continue;
        let re2 = true;
        for (let i2 = 0;i2 < sta.allkana2.length;i2++) {
            let i3 = sta.kana[sta.allkana2[i2]].sta.findIndex(e => (e[0] == v[i] || e[1] == v[i] || e[2] == v[i]));
            if (i3 == -1) continue;
            else {
                re.push(sta.kana[sta.allkana2[i2]].sta[i3]);
                re2 = false;
                continue toho;
            }
        }
        if (re2) {
            for (let i4 = 0;i4 < sta.allskana.length;i4++) {
                console.log(i4,sta.allskana[i4]);
                let i3 = sta.skana[sta.allskana[i4]].sta.findIndex(e => (e[0] == v[i] || e[1] == v[i] || e[2] == v[i]));
                if (i3 == -1) continue;
                else {
                    re.push(sta.skana[sta.allskana[i4]].sta[i3]);
                    continue toho;
                }
            }
        }
    }
    /*let tr1 = [...Array(re.length)].map((_,ir) => re[ir][0]);
    let tr2 = [...Array(re.length)].map((_,ir) => `${re[ir][1]}：${re[ir][0]}`);*/
    if (m == 0) return re[0][0];
    else return Object.fromEntries(re);
};


//auto.js
let atem = {tl:{},atm:false};
let auto = { d: [], f: { box: {} }, t: { fst: [], tf: true, k: 0, kiro: 0 }, r: [], l: [], r2: [] ,his:{},r3:[],r4:[]};
[auto.com, atem.com] = [new Array(7), new Array(7)];
atem.com[1] = sta.allkana2.slice(sta.allkana2.findIndex(e => e == "ウチウソ"), sta.allkana2.findIndex(e => e == "セキホ") + 1);
atem.com[1] = atem.com[1].concat([...Array(atem.com[1].length)].map((_, ir) => [...Array(sta.kana[atem.com[1][ir]].sta.length)].map((_2, ir2) => sta.kana[atem.com[1][ir]].sta[ir2].slice(0, 3))).flat(Infinity));
auto.com[1] = new RegExp(`${[...Array(atem.com[1].length)].map((_, ir) => `^${atem.com[1][ir]}$`).join("|")}`, "i");
atem.com[5] = sta.allkana2.slice(sta.allkana2.findIndex(e => e == "ヨサン"), sta.allkana2.findIndex(e => e == "ヨト") + 1).concat(["ヒサセソ", "ヒサセ", "ウノ"]);
atem.com[5] = atem.com[5].concat([...Array(atem.com[5].length)].map((_, ir) => [...Array(sta.kana[atem.com[5][ir]].sta.length)].map((_2, ir2) => sta.kana[atem.com[5][ir]].sta[ir2].slice(0, 3))).flat(Infinity));
auto.com[5] = new RegExp(`${[...Array(atem.com[5].length)].map((_, ir) => `^${atem.com[5][ir]}$`).join("|")}`, "i");
atem.com[6] = sta.allkana2.slice(sta.allkana2.findIndex(e => e == "カコシ"), sta.allkana2.findIndex(e => e == "キツト") + 1).concat(["キユシ", "ニキシ"]);
atem.com[6] = atem.com[6].concat([...Array(atem.com[6].length)].map((_, ir) => [...Array(sta.kana[atem.com[6][ir]].sta.length)].map((_2, ir2) => sta.kana[atem.com[6][ir]].sta[ir2].slice(0, 3))).flat(Infinity));
auto.com[6] = new RegExp(`${[...Array(atem.com[6].length)].map((_, ir) => `^${atem.com[6][ir]}$`).join("|")}`, "i");
auto.f.com = (v) => {
    if (auto.com[1].test(v)) {
        if (/^140106$|^新函館北斗$|^セカハホ$/.test(v)) return 99;
        else return 1;
    } else if (auto.com[5].test(v)) return 5;
    else if (auto.com[6].test(v)) {
        if (/^910101$|^910144$|^910103$|^910106$|^門司港$|^門司$|^小森江$|^小倉$|^モシモコ$|^モシコモ$|^モシモシ$|^モシコラ$/.test(v)) return 99;
        else return 6;
    } else return 99;
}; auto.f.ex3 = (fst, fin, ksta) => {
    atem.data2 = JSON.parse(JSON.stringify(data2));
    try {
        if (Array.isArray(ksta) == false) {
            if (ksta == "") ksta = [];
            else ksta = [ksta];
        } if (ksta.length == 0) auto.f.ex2(fst, fin);
        else {
            auto.cr10 = [];
            auto.cr12 = [auto.f.ex2(fst, ksta, false), auto.f.ex2(ksta, fin, false)];
            for (let i = 0; i < auto.cr12[0].length; i++) {
                atem.cr11 = auto.cr12[0][i][1].split("-");
                for (let i2 = 0; i2 < auto.cr12[1].length; i2++) {
                    atem.cr21 = auto.cr12[1][i2][1].split("-");
                    //console.log(atem.cr11.at(-1), atem.cr21[0], JSON.parse(JSON.stringify(atem.cr11)), JSON.parse(JSON.stringify(atem.cr21)));
                    if (atem.cr11.at(-1) == atem.cr21[0]) {
                        if (atem.cr11.length > 1 && atem.cr21.length > 1 && atem.cr11.at(-2) == atem.cr21[1]) continue;
                        atem.cr12 = `${atem.cr11.slice(0, -1).join("-")}-${auto.cr12[1][i2][1]}`;
                        if (atem.cr12.charAt(0) == "-") atem.cr12 = atem.cr12.substring(1, atem.cr12.length);
                    } else atem.cr12 = `${auto.cr12[0][i][1]}-${ksta}-${auto.cr12[1][i2][1]}`;
                    try {
                        analy.f(fst, fin, atem.cr12, 1, false, false);
                        calc(1);
                        if (temp.dup == false && data3.findIndex(e => e[0] == ksta || e[1] == ksta || e[2] == ksta || (typeof e[6] == "number" && e[6] == ksta)) != -1) auto.cr10.push([customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] + temp.sres[0]), atem.cr12]);
                    } catch (e) {
                        continue;
                    }
                }
            }
            auto.cr10.sort(function (ia, ib) { return ia[0] - ib[0] });
            if (auto.cr10.length > 50) auto.cr10 = auto.cr10.slice(0, 50);
            auto.f.view(fst, fin, auto.cr10);
        }
    } catch (e) {
        console.error(e);
        //document.getElementById("keiroinfo").innerHTML = "検索に失敗したようです。ごめんなさい。";
    } data2 = JSON.parse(JSON.stringify(atem.data2));
};
auto.f.ex2 = (fst, fin, m) => {
    console.log(fst,fin);
    if (m == undefined) m = true;
    atem.com2 = [auto.f.com(fst), auto.f.com(fin)];
    if ((atem.com2[0] == 6 && atem.com2[1] == 1) || (atem.com2[0] == 1 && atem.com2[1] == 6)) {
        auto.re = false;
        if (atem.com2[0] == 1 && atem.com2[1] == 6) {
            auto.cr2 = [auto.f.ex(fin, "小倉"), , auto.f.ex("新函館北斗", fst)];
            auto.re = true;
        } else auto.cr2 = [auto.f.ex(fst, "小倉"), , auto.f.ex("新函館北斗", fin)];
        if (auto.cr2[0].length > 7) auto.cr2[0] = auto.cr2[0].slice(0, 7);
        auto.cr2[1] = [
            [1991.9, "シンカ-440101-トホシ-220895-キタシ", 3],/*全区間新幹線*/
            [1991.9, "カコシ-910103-サンヨ-610145-トウカ-440101-トホシ-220895-キタシ", 5],/*全区間在来線
            [1991.9,"カコシ-910103-サンヨ-610145-トウカ-440101-トホシ-220895-キタシ",5]*/
        ]; auto.cr = [];
        for (let i = 0; i < auto.cr2[0].length; i++) {
            atem.cr1 = auto.cr2[0][i][1].split("-");
            for (let i2 = 0; i2 < auto.cr2[1].length; i2++) {
                if (atem.cr1.at(-1) == auto.cr2[1][i2][1].split("-")[0]) atem.cr11 = `${atem.cr1.slice(0, -1).join("-")}-${auto.cr2[1][i2][1]}`;
                else atem.cr11 = `${auto.cr2[0][i][1]}-910106-${auto.cr2[1][i2][1]}`;
                for (let i3 = 0; i3 < auto.cr2[2].length; i3++) {
                    auto.cr.push([customround(auto.cr2[1][i2][0] + auto.cr2[0][i][0] + auto.cr2[2][i3][0]), `${atem.cr11}-140106-${auto.cr2[2][i3][1]}`]);
                    auto.cr[auto.cr.length - 1].push(auto.cr.at(-1)[1].split("-").length);
                    if (auto.re) auto.cr[auto.cr.length - 1][1] = auto.cr[auto.cr.length - 1][1].split("-").reverse().join("-");
                }
            }
        }
        auto.cr.sort(function (ia, ib) { return ia[0] - ib[0] });
        if (auto.cr.length > 50) auto.cr = auto.cr.slice(0, 50);
        if (m) auto.f.view(fst, fin, auto.cr);
        else return auto.cr;
        //return auto.cr;
    } else {
        if (m) auto.f.view(fst, fin, auto.f.ex(fst, fin));
        else {
            auto.f.ex(fst, fin);
            return auto.r;
        }
    }
};
auto.f.ex = (fst, fin) => {
    [auto.r, auto.t.i1, auto.t.fst, auto.r2, auto.r3] = [[], 0, sta.allkana2.filter(e => sta.kana[e].sta.findIndex((e2) => e2[0] == fst || e2[1] == fst || e2[2] == fst) != -1).concat(sta.allskana.filter(e => sta.skana[e].sta.findIndex((e2) => e2[0] == fst || e2[1] == fst || e2[2] == fst) != -1)), [], []];
    for (let i = 0; i < auto.t.fst.length; i++) {
        if (isNaN(auto.t.fst[i])) atem.i5 = sta.kana[auto.t.fst[i]].sta;
        else atem.i5 = sta.skana[auto.t.fst[i]].sta;
        atem.i4 = atem.i5.find(e => e[0] == fst || e[1] == fst || e[2] == fst);
        auto.d = [[0, [[atem.i4[0], atem.i4[4], auto.t.fst[i]]]]];
        [auto.t.k, auto.t.kiro, auto.l] = [0, 0, []];
        while (auto.t.tf == true) {
            auto.r3.push(JSON.parse(JSON.stringify(auto.d)));
            if (auto.d.length == 1 && auto.d[0][1].length == 0) break;
            if (auto.d.at(-1)[1].length == 0) {
                while (auto.d.at(-1)[1].length == 0 && auto.d.length != 0) {
                    auto.t.k--;
                    auto.d.pop();
                    auto.l.pop();
                    if (auto.d.length == 0) break;
                    auto.d[auto.d.length - 1][1].shift();
                } if (auto.d.length == 0) break;
            } auto.t.l = auto.d.at(-1)[1][0][2];
            if (isNaN(auto.t.l)) atem.i5 = sta.kana[auto.t.l].sta;
            else atem.i5 = sta.skana[auto.t.l].sta;
            atem.i3 = atem.i5.findIndex(e => e[0] == fin || e[1] == fin || e[2] == fin);
            if (atem.i3 != -1) {
                if (auto.d.length > 1) {
                    try {
                        atem.i6 = sta.kana[auto.l.at(-1)].sta.find(e => e[0] == auto.d.at(-2)[1][0][0])[4];
                    } catch (e) {
                        atem.i6 = sta.skana[auto.l.at(-1)].sta.find(e => ((e[0] == auto.d.at(-2)[1][0][0]) || (e[6].toString().length > 5 && e[6] == auto.d.at(-2)[1][0][0])))[4];
                    }
                } else atem.i6 = 0;
                atem.i4 = atem.i5.find(e => (e[0] == auto.d.at(-1)[1][0][0] || (isNaN(e[6]) == false && e[6].toString().length > 5 && e[6] == auto.d.at(-1)[1][0][0])));
                if (auto.d.length > 1) auto.r.push([customround(auto.d.at(-1)[0] + Math.abs(auto.d.at(-1)[1][0][1] - atem.i6) + Math.abs(atem.i5[atem.i3][4] - atem.i4[4])), [...Array(auto.d.length)].map((_, ir) => `${auto.d[ir][1][0][0]}-${auto.d[ir][1][0][2]}`).join("-").split("-").slice(1)]);
                else auto.r.push([customround(auto.d.at(-1)[0] + Math.abs(atem.i5[atem.i3][4] - atem.i4[4])), [...auto.l].concat(auto.t.l)]);
                auto.d[auto.d.length - 1][1].shift();
                if (auto.d.at(-1)[1].length == 0) {
                    auto.d.pop();
                    auto.l.pop();
                    auto.t.k--;
                    if (auto.d.length == 0) break;
                    auto.d[auto.d.length - 1][1].shift();
                }
            } else {
                if (auto.t.k > 2) {
                    if (auto.d.length > 1) {
                        try {
                            atem.i4 = sta.kana[auto.l.at(-1)].sta.find(e => e[0] == auto.d.at(-2)[1][0][0])[4];
                        } catch (e) {
                            atem.i4 = sta.skana[auto.l.at(-1)].sta.find(e => ((e[0] == auto.d.at(-2)[1][0][0]) || (e[6].toString().length > 5 && e[6] == auto.d.at(-2)[1][0][0])))[4];
                        } atem.i4 = Math.abs(auto.d.at(-1)[1][0][1] - atem.i4);
                    } else atem.i4 = 0;
                    auto.r2.push([auto.d.at(-1)[0] + atem.i4, [...Array(auto.d.length)].map((_, ir) => `${auto.d[ir][1][0][0]}-${auto.d[ir][1][0][2]}`).join("-"), auto.d.at(-1)[1][0][0]]);
                    auto.d[auto.d.length - 1][1].shift();
                    if (auto.d.at(-1)[1].length == 0) {
                        auto.d.pop();
                        auto.l.pop();
                        auto.t.k--;
                        if (auto.d.length == 0) break;
                        auto.d[auto.d.length - 1][1].shift();
                    }
                } else {
                    if (auto.d.at(-1)[1].length == 0) {
                        auto.d.pop();
                        auto.l.pop();
                        auto.t.k--;
                        if (auto.d.length == 0) break;
                        auto.d[auto.d.length - 1][1].shift();
                    } else {
                        if (auto.d.length > 1) {
                            try {
                                atem.i4 = sta.kana[auto.l.at(-1)].sta.find(e => e[0] == auto.d.at(-2)[1][0][0])[4];
                            } catch (e) {
                                atem.i4 = sta.skana[auto.l.at(-1)].sta.find(e => ((e[0] == auto.d.at(-2)[1][0][0]) || (e[6].toString().length > 5 && e[6] == auto.d.at(-2)[1][0][0])))[4];
                            } atem.i4 = Math.abs(auto.d.at(-1)[1][0][1] - atem.i4);
                        } else atem.i4 = 0;
                        auto.d.push([auto.d.at(-1)[0] + atem.i4, auto.f.set(auto.t.l, auto.l.at(-1), auto.d.at(-1)[1][0][0])]);
                        auto.l.push(auto.t.l);
                        auto.t.k++;
                    }
                }
            } atem.fst = false;
        }
    } if (auto.r.length < 4) {
        auto.t.i1 = 0;
        auto.t.fin = sta.allkana2.filter(e => sta.kana[e].sta.findIndex((e2) => e2[0] == fin || e2[1] == fin || e2[2] == fin) != -1).concat(sta.allskana.filter(e => sta.skana[e].sta.findIndex((e2) => e2[0] == fin || e2[1] == fin || e2[2] == fin) != -1));
        for (let i = 0; i < auto.t.fin.length; i++) {
            if (isNaN(auto.t.fin[i])) atem.i5 = sta.kana[auto.t.fin[i]].sta;
            else atem.i5 = sta.skana[auto.t.fin[i]].sta;
            atem.i4 = atem.i5.find(e => e[0] == fin || e[1] == fin || e[2] == fin);
            [auto.d, auto.t.k, auto.t.kiro, auto.l] = [[[0, [[atem.i4[0], atem.i4[4], auto.t.fin[i]]]]], 0, 0, []];
            while (auto.t.tf == true) {
                if (auto.d.length == 1 && auto.d[0][1].length == 0) break;
                if (auto.d.at(-1)[1].length == 0) {
                    while (auto.d.at(-1)[1].length == 0 && auto.d.length != 0) {
                        auto.t.k--;
                        auto.d.pop();
                        auto.l.pop();
                        if (auto.d.length == 0) break;
                        auto.d[auto.d.length - 1][1].shift();
                    } if (auto.d.length == 0) break;
                } auto.t.l = auto.d.at(-1)[1][0][2];
                if (isNaN(auto.t.l)) atem.i5 = sta.kana[auto.t.l].sta;
                else atem.i5 = sta.skana[auto.t.l].sta;
                atem.i3 = auto.r2.flatMap((_, i) => (_[1].split("-").at(-1) == auto.t.l ? i : []));
                if (atem.i3.length > 0) {
                    if (auto.d.length > 1) {
                        try {
                            atem.i6 = sta.kana[auto.l.at(-1)].sta.find(e => e[0] == auto.d.at(-2)[1][0][0])[4];
                        } catch (e) {
                            atem.i6 = sta.skana[auto.l.at(-1)].sta.find(e => ((e[0] == auto.d.at(-2)[1][0][0]) || (e[6].toString().length > 5 && e[6] == auto.d.at(-2)[1][0][0])))[4];
                        } try {
                            atem.i8 = sta.kana[auto.t.l].sta.find(e => e[0] == auto.d.at(-1)[1][0][0])[4];
                        } catch (e) {
                            atem.i8 = sta.skana[auto.t.l].sta.find(e => ((e[0] == auto.d.at(-1)[1][0][0]) || (e[6].toString().length > 5 && e[6] == auto.d.at(-1)[1][0][0])))[4];
                        }
                    } else {
                        [atem.i6, atem.i7] = [0, 0];
                    } atem.i4 = atem.i5.find(e => e[0] == auto.d.at(-1)[1][0][0]);
                    for (let i2 = 0; i2 < atem.i3.length; i2++) {
                        if (auto.d.length > 1) {
                            try {
                                atem.i7 = sta.kana[auto.t.l].sta.find(e => e[0] == auto.r2[atem.i3[i2]][2])[4];
                            } catch (e) {
                                atem.i7 = sta.skana[auto.t.l].sta.find(e => ((e[0] == auto.r2[atem.i3[i2]][2]) || (e[6].toString().length > 5 && e[6] == auto.r2[atem.i3[i2]][2])))[4];
                            } atem.i7 = Math.abs(atem.i8 - atem.i7);
                        } else atem.i7 = 0;
                        auto.r.push([customround(auto.d.at(-1)[0] + auto.r2[atem.i3[i2]][0] + Math.abs(auto.d.at(-1)[1][0][1] - atem.i6) + atem.i7), auto.r2[atem.i3[i2]][1].split("-").slice(0, -1).concat([...Array(auto.d.length)].map((_, ir) => `${auto.d[ir][1][0][0]}-${auto.d[ir][1][0][2]}`).join("-").split("-").reverse()).slice(1, -1)]);
                    }
                }
                if (auto.t.k > 2) {
                    auto.d[auto.d.length - 1][1].shift();
                    if (auto.d.at(-1)[1].length == 0) {
                        auto.d.pop();
                        auto.l.pop();
                        auto.t.k--;
                        if (auto.d.length == 0) break;
                        auto.d[auto.d.length - 1][1].shift();
                    }
                } else {
                    if (auto.d.at(-1)[1].length == 0) {
                        auto.d.pop();
                        auto.l.pop();
                        auto.t.k--;
                        if (auto.d.length == 0) break;
                        auto.d[auto.d.length - 1][1].shift();
                    } else {
                        if (auto.d.length > 1) {
                            try {
                                atem.i4 = sta.kana[auto.l.at(-1)].sta.find(e => e[0] == auto.d.at(-2)[1][0][0])[4];
                            } catch (e) {
                                atem.i4 = sta.skana[auto.l.at(-1)].sta.find(e => ((e[0] == auto.d.at(-2)[1][0][0]) || (e[6].toString().length > 5 && e[6] == auto.d.at(-2)[1][0][0])))[4];
                            } atem.i4 = Math.abs(auto.d.at(-1)[1][0][1] - atem.i4);
                        } else atem.i4 = 0;
                        auto.d.push([auto.d.at(-1)[0] + atem.i4, auto.f.set(auto.t.l, auto.l.at(-1), auto.d.at(-1)[1][0][0])]);
                        auto.l.push(auto.t.l);
                        auto.t.k++;
                    }
                } atem.fst = false;
            }
        }
    } auto.r.sort(function (ia, ib) { return (ia[0] - ib[0]) });
    [auto.r, auto.r3] = [auto.r.filter(e => ([...new Set(e[1])].length == e[1].length && auto.r[0][0] * 2 > e[0])), {}]
    for (let i = 0; i < auto.r.length; i++) {
        atem.i11 = auto.r[i][1].filter((e, ir) => ir % 2 == 0).join("-");
        if (auto.r[i][0].toString() in auto.r3) {
            if (atem.i11 in auto.r3[auto.r[i][0].toString()]) {
                console.log(["シンカ","440131","トウカ"].every(kw => auto.r[i][1].includes(kw)));
                console.log(JSON.parse(JSON.stringify(auto.r[i][1])));
                if (auto.r3[auto.r[i][0].toString()][atem.i11].length < 1 || (atem.atm && ["シンカ","440131","トウカ"].every(kw => auto.r[i][1].includes(kw)))) auto.r3[auto.r[i][0].toString()][atem.i11].push([auto.r[i][1].join("-"), auto.r[i][1].length]);
            } else auto.r3[auto.r[i][0].toString()][atem.i11] = [[auto.r[i][1].join("-"), auto.r[i][1].length]];
        } else {
            auto.r3[auto.r[i][0].toString()] = {};
            auto.r3[auto.r[i][0].toString()][atem.i11] = [[auto.r[i][1].join("-"), auto.r[i][1].length]];
        }
    } [auto.r4, auto.r] = [Object.keys(auto.r3).sort(function (ia, ib) { return (Number(ia) - Number(ib)) }), []];
    for (let i = 0; i < auto.r4.length; i++) {
        atem.i11 = Object.values(auto.r3[auto.r4[i]]).sort(function (ia, ib) { return ia[0][1] - ib[0][1] });
        for (let i3 = 0; i3 < atem.i11.length; i3++) {
            auto.r.push([auto.r4[i] - 0, atem.i11[i3][0][0]]);
            if (atem.i11[i3].length > 1 && ["シンカ","440131","トウカ"].every(kw => atem.i11[i3][1][0].includes(kw))) auto.r.push([auto.r4[i] - 0, atem.i11[i3][1][0]]);
        }
    } if (auto.r.length > 150) auto.r = auto.r.slice(0, 150);
    for (let i = 0; i < auto.r.length; i++) {
        try {
            analy.f(fst, fin, auto.r[i][1], 1, false, false);
            calc(1);
            if (temp.dup) {
                auto.r.splice(i, 1);
                i--;
            }
        } catch (e) {
            auto.r.splice(i, 1);
            i--;
        }
    } return auto.r;
};
auto.f.view = (fst, fin, r) => {
    atem.dom = [];
    auto.r4 = [];
    if (r.length == 0) {
        ;//document.getElementById("keiroinfo").innerHTML = "候補が見つかりませんでした。ごめんなさい。";
    } else {
        for (let i = 0; i < r.length; i++) {
            //console.log(r[i]);
            if (Array.isArray(r[i])) r[i] = r[i][1];
            analy.f(fst, fin, r[i], 1, false, false);
            calc2(1);
            atem.kanacre = analy.cre();
            atem.expkeiyu = exp.keiyu(atem.kanacre).join("・");
            if (/新幹線・(上野|熊谷|本庄早稲田)・新幹線|(東京|上野|大宮)・新幹線・(大宮|上野|東京)/.test(atem.expkeiyu)) continue;
            else if (/内浦湾線・函館線・(内浦湾線|千歳線)/.test(atem.expkeiyu)) continue;
            auto.r4.push({"kiro":customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] + temp.sres[0]),"kana":atem.kanacre,"via":atem.expkeiyu});
            //atem.dom.push(`<tr onclick="auto.f.load('${fst}','${fin}','${atem.kanacre.join("-")}')"><td>${customround(temp.c.kiro[0][0] + temp.c.kiro[0][1] + temp.sres[0])}</td><td>${temp.res}</td><td>${atem.expkeiyu}</td></tr>`);
        } //atem.dom = `<table>${atem.dom.join("")}</table>`;
        //document.getElementById("keiroinfo").innerHTML = atem.dom;
    } return atem.dom;
};
auto.f.set = (v, vb, vs) => {
    if (isNaN(v)) atem.i1 = sta.kana[v].sta;
    else atem.i1 = sta.skana[v].sta;
    atem.i2 = [];
    for (let i = 0; i < atem.i1.length; i++) {
        if (atem.i1[i][3] != false && atem.i1[i][0] != vs) {
            for (let i2 = 0; i2 < atem.i1[i][3].length; i2++) {
                if (atem.i1[i][3][i2] != vb) {
                    if (atem.i1[i][0].toString().length == 7 && isNaN(atem.i1[i][6]) == false && atem.i1[i][6].toString().length == 6) atem.i2.push([atem.i1[i][6], atem.i1[i][4], atem.i1[i][3][i2]]);
                    else atem.i2.push([atem.i1[i][0], atem.i1[i][4], atem.i1[i][3][i2]]);
                }
            }
        }
    } return atem.i2;
};
auto.tl = [{l:"カコシ",sta:[910115,910133],l2:"チクホ"},{l:"シンエ",sta:[301121,301150],l2:"エチコ"}];
for (let i = 0;i < auto.tl.length;i++) {
    atem.tl[auto.tl[i].l] = [sta.kana[auto.tl[i].l].sta.findIndex(e => e[0] == auto.tl[i].sta[0]),sta.kana[auto.tl[i].l].sta.findIndex(e => e[0] == auto.tl[i].sta[1])];
}; auto.f.set2 = (v, vb, vs) => {
    if (isNaN(v)) atem.i1 = sta.kana[v].sta;
    else atem.i1 = sta.skana[v].sta;
    atem.i2 = [];
    atem.i12 = atem.i1.findIndex((e) => e[0] == vs || e[6] == vs);
    for (let i = 0; i < atem.i1.length; i++) {
        if (isNaN(v) && ((i < atem.i12 && (atem.i1[i][6].toString().at(-2) == auto.t.com) == false) || (i > atem.i12 && (atem.i1[i - 1][6].toString().at(-2) == auto.t.com) == false))) continue;
        else if (atem.i1[i][0].toString() in auto.his && Math.abs(atem.i1[atem.i12][4] - atem.i1[i][4]) + auto.d.at(-1)[0] > auto.his[atem.i1[i][0].toString()]) continue;
        else auto.his[atem.i1[0].toString()] = customround(Math.abs(atem.i1[atem.i12][4] - atem.i1[i][4]) + auto.d.at(-1)[0]);       
        if (atem.i1[i][3] != false && atem.i1[i][0] != vs) {
            for (let i2 = 0; i2 < atem.i1[i][3].length; i2++) {
                if (atem.i1[i][3][i2] == vb || sta.shinka.includes(atem.i1[i][3][i2])) continue;
                if (atem.i1[i][0].toString().length == 7 && isNaN(atem.i1[i][6]) == false && atem.i1[i][6].toString().length == 6) atem.i2.push([atem.i1[i][6], atem.i1[i][4], atem.i1[i][3][i2]]);
                else atem.i2.push([atem.i1[i][0], atem.i1[i][4], atem.i1[i][3][i2]]);
            }
        }
    } return atem.i2;
}; 
auto.f.stc = (v) => {
    if (v == "") return 0;
    let re2 = true;
    for (let i2 = 0;i2 < sta.allkana2.length;i2++) {
        let i3 = sta.kana[sta.allkana2[i2]].sta.findIndex(e => (e[0] == v || e[1] == v || e[2] == v));
        if (i3 == -1) continue;
        else {
            return sta.kana[sta.allkana2[i2]].sta[i3];
        }
    }
    for (let i4 = 0;i4 < sta.allskana.length;i4++) {
        let i3 = sta.skana[sta.allskana[i4]].sta.findIndex(e => (e[0] == v || e[1] == v || e[2] == v));
        if (i3 == -1) continue;
        else {
            return sta.skana[sta.allskana[i4]].sta[i3];
        }
    }
}
auto.f.ex4 = (fst, fin) => { //近郊区間内完結用
    [auto.his,auto.r, auto.t.i1, auto.r2, auto.r3,] = [{},[], 0, [], []];
    auto.t.fst = fst;
    auto.t.fin = fin;
    let stas = [auto.t.fst,auto.t.fin];
    if (auto.t.fst.toString().types() != 0) stas[0] = auto.f.stc(auto.t.fst)[0];
    if (auto.t.fin.toString().types() != 0) stas[1] = auto.f.stc(auto.t.fin)[0];
    console.log(stas);
    if (stas[0].toString().types() == 0 && stas[1].toString().types() == 0) {
        let pat = [];
        auto.dstr = [];
        [auto.t.fstl3,auto.t.finl3] = [[],[]];
        if (stas[0].toString().length == 7) {
            auto.t.fstl = sta.allskana.find(e => sta.skana[e].sta.some((e2) => e2[0] == stas[0] || e2[1] == stas[0] || e2[2] == stas[0]));
            auto.t.fstl2 = sta.allskana2.filter(e => sta.skana2[e].code == auto.t.fstl);
            auto.t.fstl3 = [...new Array(auto.t.fstl2.length)].map((_,ir) => [sta.skana2[auto.t.fstl2[ir]].sta,auto.t.fstl2[ir]]);
        } else auto.t.fstl3 = [[stas[0],""]];
        if (stas[1].toString().length == 7) {
            auto.t.finl = sta.allskana.find(e => sta.skana[e].sta.some((e2) => e2[0] == stas[1] || e2[1] == stas[1] || e2[2] == stas[1]));
            auto.t.finl2 = sta.allskana2.filter(e => sta.skana2[e].code == auto.t.finl);
            auto.t.finl3 = [...new Array(auto.t.finl2.length)].map((_,ir) => [sta.skana2[auto.t.finl2[ir]].sta,auto.t.finl2[ir]]);
        } else auto.t.finl3 = [[stas[1],""]];
        for (let i = 0;i < auto.t.fstl3.length;i++) {
            for (let i2 = 0;i2 < auto.t.finl3.length;i2++) {
                let dstr2 = dst(auto.t.fstl3[i][0],auto.t.finl3[i2][0]);
                if (dstr2.lines.length > 0) auto.dstr.push(`${(auto.t.fstl3[i][1] == "")? "":`${auto.t.fstl3[i][1]}-${sta.skana2[auto.t.fstl3[i][1]].sta}-`}${dstr2.lines.join("-")}${(auto.t.finl3[i2][1] == "")?"":`-${sta.skana2[auto.t.finl3[i2][1]].sta}-${auto.t.finl3[i2][1]}`}`);
            }
        } //auto.f.view(stas[0],stas[1],auto.dstr);
        if (auto.dstr.length == 1) return auto.dstr[0].split("-");
        else if (auto.dstr.length == 0) return [];
        auto.t.ds = new Array(auto.dstr.length);
        for (let i = 0;i < auto.dstr.length;i++) {
            console.log(`${stas[0]}-${auto.dstr[i]}-${stas[1]}`);
            analy.f(stas[0],stas[1],auto.dstr[i],1);
            calc2(1);
            if (temp.dup) auto.t.ds[i] = 9999999999;
            else auto.t.ds[i] = temp.res;
        } console.log(minindex(auto.t.ds));
        return auto.dstr[minindex(auto.t.ds)].split("-");
    }
    return [];
};//auto.f.ex4("石岡","大洗")
function minindex(arr) {
  return arr.length ? arr.indexOf(Math.min(...arr)) : 0; //おかしいなら0を回答
}