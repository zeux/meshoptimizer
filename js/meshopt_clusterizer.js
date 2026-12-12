// This file is part of meshoptimizer library and is distributed under the terms of MIT License.
// Copyright (C) 2016-2026, by Arseny Kapoulkine
var MeshoptClusterizer = (function () {
	// Built with clang version 22.1.0-wasi-sdk
	// Built from meshoptimizer 1.3
	var wasm =
		'b9H79Tebbbe:peP9Geueu9Geub9Gbb9Giuuueu9Gmuuuuuuuuuuu9999eu9Gouuuuuueu9Gruuuuuuub9Gxuuuuuuuuuuuueu9Gxuuuuuuuuuuu99eu9GPuuuuuuuuuuuuu99b9Gouuuuuub9Gvuuuuub9Gluuuub9GDuuuuuuuuueuiKLdilvorwDqoooqkxmqbiibeilve9Weiiviebeoweuecj:Gdkr:pdko9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9I919P29K9nW79O2Wt79c9V919U9KbeY9TW79O9V9Wt9F9I919P29K9nW79O2Wt7S2W94bd39TW79O9V9Wt9F9I919P29K9nW79O2Wt79t9W9Ht9P9H2bo39TW79O9V9Wt9F9J9V9T9W91tWJ2917tWV9c9V919U9K7bw39TW79O9V9Wt9F9J9V9T9W91tW9nW79O2Wt9c9V919U9K7bkE9TW79O9V9Wt9F9J9V9T9W91tW9t9W9OWVW9c9V919U9K7bxL9TW79O9V9Wt9F9V9Wt9P9T9P96W9nW79O2WtbPY9TW79O9V9Wt9F9W9HVt9Pt9P9V9UJ2917tWV7bsl79IV9RbHDwebcekdCXq:G:8eLdbkIbabaec9:fgefcufae9Ugeabci9Uadfcufad9Ugbaeab0Ek:88JDPue99eux99due99euo99iu8Jjjjjbc:WD9Rgm8KjjjjbdndnalmbcbhPxekamc:Cwfcbc;Kbz:tjjjb8AcuaocdtgsaocFFFFi0Ehzcbyd;0:G:cjbhHdndnalcb9imbaoal9nmbamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waihzalhsinaHazydbcdtfcbBdbazclfhzascufgsmbkaihzalhsinaHazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkaihzalhCcbhXindnaHazydbcdtgQfgsydbcb9imbaOaQfaXBdbasasydbgQcjjjj94VBdbaQaXfhXkazclfhzaCcufgCmbkalci9UhLdnalci6mbcbhzaihsinascwfydbhCasclfydbhXaOasydbcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaXcdtfgXaXydbgXcefBdbaAaXcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaihzalhsindnaHazydbcdtgCfgXydbgQcu9kmbaXaQcFFFFrGgQBdbaOaCfgCaCydbaQ9RBdbkazclfhzascufgsmbxdkkamazaHHjjjjbbgHBd:CwamceBd;8wamazcbyd;0:G:cjbHjjjjbbgOBd:GwamcdBd;8wamcualcdtalcFFFFi0Ecbyd;0:G:cjbHjjjjbbgABd:KwamciBd;8waHcbasz:tjjjbhXaihzalhsinaXazydbcdtfgCaCydbcefBdbazclfhzascufgsmbkalci9UhLdnaoTmbcbhzaOhsaXhCaohQinasazBdbasclfhsaCydbazfhzaCclfhCaQcufgQmbkkdnalci6mbcbhzaihsinascwfydbhCasclfydbhQaOasydbcdtfgKaKydbgKcefBdbaAaKcdtfazBdbaOaQcdtfgQaQydbgQcefBdbaAaQcdtfazBdbaOaCcdtfgCaCydbgCcefBdbaAaCcdtfazBdbascxfhsaLazcefgz9hmbkkaoTmbcbhzaohsinaOazfgCaCydbaXazfydb9RBdbazclfhzascufgsmbkkamaLcbyd;0:G:cjbHjjjjbbgzBd:OwamclBd;8wazcbaLz:tjjjbhYamcuaLcK2alcjjjjd0Ecbyd;0:G:cjbHjjjjbbg8ABd:SwamcvBd;8wJbbbbhEdnalci6g3mbarcd4hKaihsa8AhzaLhrJbbbbh5inavasclfydbaK2cdtfgCIdlh8EavasydbaK2cdtfgXIdlhEavascwfydbaK2cdtfgQIdlh8FaCIdwhaaXIdwhhaQIdwhgazaCIdbg8JaXIdbg8KMaQIdbg8LMJbbnn:vUdbazclfaXIdlaCIdlMaQIdlMJbbnn:vUdbaQIdwh8MaCIdwh8NaXIdwhyazcxfa8EaE:tg8Eagah:tggNaaah:tgaa8FaE:tghN:tgEJbbbbJbbjZa8Ja8K:tg8FahNa8Ea8La8K:tg8KN:tghahNaEaENaaa8KNa8FagN:tgEaENMMg8K:rg8E:va8KJbbbb9BEg8KNUdbazczfaEa8KNUdbazcCfaha8KNUdbazcwfa8Maya8NMMJbbnn:vUdba5a8EMh5ascxfhsazcKfhzarcufgrmbka5aL:Z:vJbbbZNhEkamcuaLcdtalcFFFF970Ecbyd;0:G:cjbHjjjjbbgCBd:WwamcoBd;8waq:Zhhdna3mbcbhzaChsinasazBdbasclfhsaLazcefgz9hmbkkaEahNhhamcuaLcltalcFFFFd0Ecbyd;0:G:cjbHjjjjbbg8PBd:0wamcrBd;8wcba8Pa8AaCaLcbz:djjjb8AJFFuuh8MJFFuuh8NJFFuuhydnalci6mbJFFuuhya8AhzaLhsJFFuuh8NJFFuuh8MinazcwfIdbgEa8Ma8MaE9EEh8MazclfIdbgEa8Na8NaE9EEh8NazIdbgEayayaE9EEhyazcKfhzascufgsmbkkah:rhEamaocetgzcuaocu9kEcbyd;0:G:cjbHjjjjbbgCBd:4wdndnaoal9nmbaihzalhsinaCazydbcetfcFFi87ebazclfhzascufgsmbxdkkaCcFeazz:tjjjb8AkaEJbbbZNh8JcuhIdnalci6mbcbhsJFFuuhEa8AhzcuhIinazcwfIdba8M:tghahNazIdbay:tghahNazclfIdba8N:tghahNMM:rghaEaIcuSahaE9DVgXEhEasaIaXEhIazcKfhzaLascefgs9hmbkkamczfcbcjwz:tjjjb8Aam9cb83iwam9cb83ibaxa8JNh8RJbbjZak:th8Lcbh8SJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8Ycbh8ZcbhPinJbbbbhEdna8STmbJbbjZa8S:Z:vhEkJbbbbhhdna8Ya8YNa8Wa8WNa8Xa8XNMMg8KJbbbb9BmbJbbjZa8K:r:vhhka8VaENh8Ka8UaENh5aRaENh8EaIhLdndndndndna8SaPVTmbamydwg80Tmea8YahNh8Fa8XahNhaa8WahNhgaeamydbcdtfh81cbh3JFFuuhEcvhQcuhLindnaHa81a3cdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhsindndnaCaiasydbgKcx2fgzclfydbgrcetf8Vebcs4aCazydbgXcetf8Vebcs4faCazcwfydbglcetf8Vebcs4fgombcbhzxekcehzaHaXcdtfydbgXceSmbcehzaHarcdtfydbgrceSmbcehzaHalcdtfydbglceSmbdnarcdSaXcdSfalcdSfcd6mbaocefhzxekaocdfhzkdnazaQ9kmba8AaKcK2fgXIdwa8K:tghahNaXIdba8E:tghahNaXIdla5:tghahNMM:ra8J:va8LNJbbjZMJ9VO:d86JbbjZaXIdCa8FNaXIdxagNaaaXIdzNMMakN:tghahJ9VO:d869DENghaEazaQ6ahaE9DVgXEhEaKaLaXEhLazaQaXEhQkasclfhsavcufgvmbkka3cefg3a809hmbkkaLcu9hmekama8KUd:ODama5Ud:KDama8EUd:GDamcuBd:qDamcFFF;7rBdjDa8Pcba8AaYamc:GDfamc:qDfamcjDfz:ejjjbamyd:qDhLdndnaxJbbbb9ETmba8SaD6mbaLcuSmeceh3amIdjDa8R9EmixdkaLcu9hmekdna8STmbabaPcltfgHam8Piw83dwaHam8Pib83dbaPcefhPkc3hHinamc:CwfaHfydbcbyd;4:G:cjbH:bjjjbbaHc98fgHc989hmbxvkkcbh3a8Saq9pmbamydwaCaiaLcx2fgzydbcetf8Vebcs4aCazcwfydbcetf8Vebcs4faCazclfydbcetf8Vebcs4ffaw9nmekcbhzcbhsdna8ZTmbcbhsamczfhXinamczfascdtfaXydbgQBdbaXclfhXasaYaQfRbbTfhsa8Zcufg8ZmbkkamydwhlamydbhXam9cu83i:GDam9cu83i:ODam9cu83i:qDam9cu83i:yDinamcjDfazfcFFF;7rBdbazclfgzcz9hmbkasc;8easclfc:bd6Eg8Zcdth80dnalTmbaeaXcdtfhocbhrindnaHaoarcdtfydbcdtgzfydbgvTmbaAaOazfydbcdtfhscuhQcuhzinaHaiasydbgKcx2fgXclfydbcdtfydbaHaXydbcdtfydbfaHaXcwfydbcdtfydbfgXazaXaz6gXEhzaKaQaXEhQasclfhsavcufgvmbkaQcuSmba8AaQcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEcbhsindndnazamc:qDfasfgvydbgX6mbazaX9hmeaEamcjDfasfIdb9FTmekavazBdbamc:GDfasfaQBdbamcjDfasfaEUdbxdkasclfgscz9hmbkkarcefgral9hmbkkamczfa80fhQcbhzcbhsindnamc:GDfazfydbgXcuSmbaQascdtfaXBdbascefhskazclfgzcz9hmbkasa8Zfg8ZTmbJFFuuhhcuhKamczfhza8ZhvcuhQina8AazydbgXcK2fgsIdwa8M:tgEaENasIdbay:tgEaENasIdla8N:tgEaENMM:rhEdndnaHaiaXcx2fgsclfydbcdtfydbaHasydbcdtfydbfaHascwfydbcdtfydbfgsaQ6mbasaQ9hmeaEah9DTmekaEhhashQaXhKkazclfhzavcufgvmbkaKcuSmbaKhLkdnamaiaLcx2fgrydbarclfydbarcwfydbaCabaeadaPawaqa3z:fjjjbTmbaPcefhPJbbbbhRJbbbbh8UJbbbbh8VJbbbbh8WJbbbbh8XJbbbbh8YkcbhXinaAaOaraXcdtfydbcdtgsfydbcdtfgKhzaHasfgvydbgQhsdnaQTmbdninazydbaLSmeazclfhzascufgsTmdxbkkazaKaQcdtfc98fydbBdbavavydbcufBdbkaXcefgXci9hmbka8AaLcK2fgzIdbhEazIdlhhazIdwh8KazIdxh5azIdzh8EazIdCh8FaYaLfce86bba8Ya8FMh8Ya8Xa8EMh8Xa8Wa5Mh8Wa8Va8KMh8Va8UahMh8UaRaEMhRamydxh8Sxbkkamc:WDf8KjjjjbaPk:grivuv99lu8Jjjjjbca9Rgo8Kjjjjbdndnalcw0mbaiydbhraeabcitfgwalcdtciVBdlawarBdbdnalcd6mbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkkalabfhwxekcbhqaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhkJbbjZhxinadaiaqcdtfydbcK2fhDcbhwinaoczfawfgraDawfIdbgmarIdbgP:tgsaxNaPMgPUdbaoawfgrasamaP:tNarIdbMUdbawclfgwcx9hmbkJbbjZakJbbjZMgk:vhxaqcefgqal9hmbkcbhradcbcecdaoIdlgmaoIdwgP9GEgwaoIdbgsaP9GEawasam9GEgzcdtgwfhHaoczfawfIdbhmaihwalhDinaiarcdtfgqydbhOaqawydbgABdbawaOBdbawclfhwaraHaAcK2fIdbam9DfhraDcufgDmbkdndnarTmbavc8X9kmbalar9hmekaiydbhraeabcitfgwalcdtciVBdlawarBdbaiclfhralcufhDawcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekaeabcitfhwdnalc;ab0mbarcv6aralc98f9pVTmbawaiydbBdbawalcdtciVBdlaiclfhralcufhDabcitaefcxfhwinarydbhqawcuBdbawc98faqBdbawcwfhwarclfhraDcufgDmbkalabfhwxekawamUdbawawydlc98GazVBdlabcefaeadaiaravcefgqz:djjjbhDawawydlciGaDabcu7fcdtVBdlaDaeadaiarcdtfalar9Raqz:djjjbhwkaocaf8Kjjjjbawk;Oddvue99dninabaecitfgrydlgwcd4gDTmednawciGgqci9hmbcihqdnawcl6mbabaecitfhbcbheawhqcehkindnaiabydbgDfRbbmbcbhkadaDcK2fgwIdwalIdw:tgxaxNawIdbalIdb:tgxaxNawIdlalIdl:tgxaxNMM:rgxaoIdb9DTmbaoaxUdbavaDBdbarydlhqkabcwfhbaecefgeaqcd46mbkakceGTmikaraqciGBdlskdnabcbaDalaqcdtfIdbarIdb:tgxJbbbb9FEgwaD7aecefgDfgecitfydlabawaDfgDcitfydlVci0mbaraqBdlkabaDadaialavaoz:ejjjbax:laoIdb9Fmbkkkjlevudndnabydwgxaladcetfgm8Vebcs4alaecetfgP8Vebgscs4falaicetfgz8Vebcs4ffaD0mbakmbcbhDabydxaq6mekavawcltfgxab8Pdw83dwaxab8Pdb83dbabydbhDdnabydwgwTmbaoaDcdtfhxawhsinalaxydbcetfcFFi87ebaxclfhxascufgsmbkkabaDawfBdbabydxhxab9cb83dwababydlaxci2fBdlaP8VebhscehDcbhxkdnascztcz91cu9kmbabaxcefBdwaPax87ebaoabydbcdtfaxcdtfaeBdbkdnam8Uebcu9kmbababydwgxcefBdwamax87ebaoabydbcdtfaxcdtfadBdbkdnaz8Uebcu9kmbababydwgxcefBdwazax87ebaoabydbcdtfaxcdtfaiBdbkarabydlfabydxci2faPRbb86bbarabydlfabydxci2fcefamRbb86bbarabydlfabydxci2fcdfazRbb86bbababydxcefBdxaDk:mPrHue99eue99eue99iu8Jjjjjbc;W;Gb9Rgx8KjjjjbdndnalmbcbhmxekcbhPaxc:m;Gbfcbc;Kbz:tjjjb8Aaxcualci9UgscltascjjjjiGEcbyd;0:G:cjbHjjjjbbgzBd:m9GaxceBd;S9GaxcuascK2gHcKfalcpFFFe0Ecbyd;0:G:cjbHjjjjbbgOBd:q9GaxcdBd;S9Gdnalci6gAmbarcd4hCascdthXaOhQazhLinavaiaPcx2fgrydwaC2cdtfhKavarydlaC2cdtfhYavarydbaC2cdtfh8AcbhraLhEinaQarfgma8Aarfg3Idbg5aYarfg8EIdbg8Fa5a8F9DEg5UdbamaKarfgaIdbg8Fa5a8Fa59DEg8FUdbamcxfgma3Idbg5a8EIdbgha5ah9EEg5UdbamaaIdbgha5aha59EEg5UdbaEa8Fa5MJbbbZNUdbaEaXfhEarclfgrcx9hmbkaQcKfhQaLclfhLaPcefgPas9hmbkkaOaHfgr9cb83dbar9cb83dzar9cb83dwaxcuascx2gralc:bjjjl0Ecbyd;0:G:cjbHjjjjbbgHBdN9GaxciBd;S9GascdthgazarfhvaxcwVhPaxclVhCaHh8Jazh8KcbhLinaxcbcj;Gbz:tjjjbhEaLas2cdthadnaAmba8Khrash3inaEarydbgmc8F91cjjjj94Vam7gmcQ4cx2fg8Ea8EydwcefBdwaEamcd4cFrGcx2fg8Ea8EydbcefBdbaEamcx4cFrGcx2fgmamydlcefBdlarclfhra3cufg3mbkkazaafh8AaHaafhXcbhmcbh3cbh8EcbhainaEamfgrydbhQara3BdbarcwfgKydbhYaKaaBdbarclfgrydbhKara8EBdbaQa3fh3aYaafhaaKa8Efh8Eamcxfgmcj;Gb9hmbkdnaAmbcbhravhminamarBdbamclfhmasarcefgr9hmbkavhrashminaEa8Aarydbg3cdtfydbg8Ec8F91a8E7cd4cFrGcx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbka8JhrashminaCa8Aarydbg3cdtfydbg8Ec8F91a8E7cx4cFrGcx2fg8Ea8Eydbg8EcefBdbava8Ecdtfa3BdbarclfhramcufgmmbkavhrashminaPa8Aarydbg3cdtfydbg8Ec8F91cjjjj94Va8E7cQ4cx2fg8Ea8Eydbg8EcefBdbaXa8Ecdtfa3Bdbarclfhramcufgmmbkka8Jagfh8Ja8Kagfh8KaLcefgLci9hmbkaEaocetgrcuaocu9kEcbyd;0:G:cjbHjjjjbbgKBd:y9GaEclBd;S9Gdndnaoal9nmbaihralhminaKarydbcetfcFFi87ebarclfhramcufgmmbxdkkaKcFearz:tjjjb8Akcbh8EaEascbyd;0:G:cjbHjjjjbbg8ABd:C9GaOaHaHascdtfaHascitfa8AascbazaKaiawaDaqakz:hjjjbdndnalci6mba8Ahrashmina8EarRbbfh8EarcefhramcufgmmbkaE9cb83iwaE9cb83ibalawc9:fgrfcufar9UgrasaDfcufaD9Ugmaram0EhYcbhmcbhra8Ehaincbh3dnarTmba8AarfRbbceSh3kamaEaiaHydbcx2fgQydbaQclfydbaQcwfydbaKabaeadamawaqa3a3ce7a8EaY9nVaaamfaY6VGz:fjjjbfhmaHclfhHaaa8AarfRbb9Rhaasarcefgr9hmbkaEydxTmeabamcltfgraE8Piw83dwaraE8Pib83dbamcefhmxekaE9cb83iwaE9cb83ibcbhmkczhrinaEc:m;Gbfarfydbcbyd;4:G:cjbH:bjjjbbarc98fgrc989hmbkkaxc;W;Gbf8Kjjjjbamk:wKDQue99iue99iul9:euw99iu8Jjjjjbc;qb9RgP8Kjjjjbaxhsaxhzdndnavax0gHmbdnavTmbcbhOaehzavhAinawaDazydbcx2fgCcwfydbcetfgX8VebhQawaCclfydbcetfgL8VebhKawaCydbcetfgC8VebhYaXce87ebaLce87ebaCce87ebaOaKcs4aYcs4faQcs4ffhOazclfhzaAcufgAmbkaehzavhAinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaAcufgAmbkcehzaqhsaOaq0mekalce86bbalcefcbavcufz:tjjjb8AxekaPaiBdxaPadBdwaPaeBdlavakaqci9Ug8Aaka8Aak6EaHEgK9RhEaxaK9Rh3aKcufh5aKceth8EaKcdtgCc98fh8FavcitgOaC9Rarfc98fhaascufhhavcufhgaraOfh8JJbbjZas:Y:vh8KcbazceakaxSEg8Lcdtg8M9Rh8NJFFuuhycuh8PcbhIcbh8RinaPclfa8RcdtfydbhQaPcb8Pd:y:G:cjbg8S83i9iaPcb8Pd:q:G:cjbgR83inaPcb8Pd1:G:cjbg8U83iUaPcb8Pdj:G:cjbg8V83i8WaPa8S83iyaPaR83iaaPa8U83iKaPa8V83izaQavcdtgYfh8WcbhXinabaQaXcdtgLfydbcK2fhAcbhzinaPc8WfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaba8WaXcu7cdtfydbcK2fhAcbhzaPIdUh8ZaPId9ih80aPId80h81aPId9ehBaPId8Wh83aPIdnhUinaPczfazfgCaAazfgOIdbg8XaCIdbg8Ya8Xa8Y9DEUdbaCczfgCaOcxfIdbg8XaCIdbg8Ya8Xa8Y9EEUdbazclfgzcx9hmbkaraLfgza80a8Z:tg8XaUa83:tg8YNa8YaBa81:tg8ZNa8Za8XNMMUdbazaYfaPIdyaPIdK:tg8XaPIdaaPIdz:tg8YNa8YaPId8KaPIdC:tg8ZNa8Za8XNMMUdbaXcefgXav9hmbkcbh85dnaHmbcbhAaQhza8JhCavhXinawaDazydbcx2fgOcwfydbcetfgL8Vebh8WawaOclfydbcetfg858Vebh86awaOydbcetfgO8Vebh87aLce87eba85ce87ebaOce87ebaCaAa86cs4a87cs4fa8Wcs4ffgABdbazclfhzaCclfhCaXcufgXmbkavhCinawaDaQydbcx2fgzcwfydbcetfcFFi87ebawazclfydbcetfcFFi87ebawazydbcetfcFFi87ebaQclfhQaCcufgCmbka8Jh85kdndndndndndndndndndndnava8E6mba8Eax9nmeavavaK9UgzaK29Raza320mda5aE9pmqa85Th87ceh8WaEhQxwka5ag9pmDa8Eax9nmixokavaK6mea5aE9pmwcehQaEhXa85Tmixlka5ag6mlxrka5ag9pmokcbhQaghXa85mekJFFuuh8XcbhLa5hzindnazcefgCaK6mbaQavaC9RgOaK6GmbarazcdtfIdbg8YaC:YNaravaz9RcdtfaYfc94fIdbg8ZaO:YNMg80a8X9Embdndna8KaOahf:YNg81:lJbbb9p9DTmba81:OhAxekcjjjj94hAka8ZasaA2aO9R:YNh8Zdndna8Kazasf:YNg81:lJbbb9p9DTmba81:OhOxekcjjjj94hOkamasaO2aC9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgOEh8XaCaLaOEhLkaza8LfgzaX6mbxlkkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazaK6mbaQaCaK6GmbaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9Embdndna8Ka85aOfydbgYahf:YNg81:lJbbb9p9DTmba81:Oh8Wxekcjjjj94h8Wkamasa8W2aY9R:Yg81a8YNa8Za81NMNa80Mg8Ya8Xa8Ya8X9DgYEh8XazaLaYEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaX6mbxikka85Th87cbh8WaghQkJFFuuh8XcbhLaEhCaahAa8FhOaKhzindnazazaK9UgXaK29RaXa320mbdna8WTmbaCaCaK9UgXaK29RaXa320mekaraOfIdbg8Yaz:YNaAIdbg8ZaC:YNMg80a8X9EmbazhXaChYdna87mba85aOfydbgXhYkdndna8KaYahf:YNg81:lJbbb9p9DTmba81:Oh86xekcjjjj94h86ka8Zasa862aY9R:YNh8Zdndna8KaXahf:YNg81:lJbbb9p9DTmba81:OhYxekcjjjj94hYkamasaY2aX9R:Ya8YNa8ZMNa80Mg8Ya8Xa8Ya8X9DgXEh8XazaLaXEhLkaCa8L9RhCaAa8NfhAaOa8MfhOaza8LfgzcufaQ6mbkkaLTmba8Xay9DTmba8XhyaLhIa8Rh8Pka8Rcefg8Rci9hmbkdndnaoc8X9kmba8Pcb9omeka8Acufh85cbhYindndndnavaY9RaxaYaxfav0Eg8WTmbcbhAaeaYcdtfgzhCa8WhXinawaDaCydbcx2fgOcwfydbcetfgQ8VebhbawaOclfydbcetfgL8VebhrawaOydbcetfgO8VebhKaQce87ebaLce87ebaOce87ebaAarcs4aKcs4fabcs4ffhAaCclfhCaXcufgXmbka8WhOinawaDazydbcx2fgCcwfydbcetfcFFi87ebawaCclfydbcetfcFFi87ebawaCydbcetfcFFi87ebazclfhzaOcufgOmbkaAaq0mekalaYfgzce86bbazcefcba8Wcufz:tjjjb8AxekalaYfgzce86bbazcefcba85z:tjjjb8Aa8Ah8Wka8WaYfgYav9pmdxbkkaravcdtg8WfhLdnaITmbaPclfa8PcdtfydbhzaIhCinaLazydbfcb86bbazclfhzaCcufgCmbkkdnavaI9nmbaPclfa8PcdtfydbaIcdtfhzavaI9RhCinaLazydbfce86bbazclfhzaCcufgCmbkkcbhYindnaYa8PSmbcbhzaraPclfaYcdtfydbgKa8WzMjjjbhCavhXaIhOinaKaOazaLaCydbgQfRbbgAEcdtfaQBdbaCclfhCaOaAfhOazaA9RcefhzaXcufgXmbkkaYcefgYci9hmbkabaeadaialaIaocefgCarawaDaqakaxamz:hjjjbabaeaIcdtgzfadazfaiazfalaIfavaI9RaCarawaDaqakaxamz:hjjjbkaPc;qbf8Kjjjjbk:Seeru8Jjjjjbc:q;ab9Rgo8Kjjjjbaoc:q8WfcFecjzz:tjjjb8AcbhrdnadTmbaehwadhDinaoarcdtfawydbgqBdbaoc:q8WfaqcFiGcdtfgkydbhxakaqBdbawclfhwaraxaq9hfhraDcufgDmbkkabaeadaoaraiavz:jjjjbaoc:q;abf8Kjjjjbk:vHloud99euk998Jjjjjbc:G;bb9Rgr8KjjjjbdndnadTmbaocd4hwcbhDcbhqindnavaeclfydbaw2cdtfgkIdbavaeydbaw2cdtfgxIdbgm:tgPavaecwfydbaw2cdtfgsIdlaxIdlgz:tgHNakIdlaz:tgOasIdbam:tgAN:tgCaCNaOasIdwaxIdwgX:tgQNakIdwaX:tgOaHN:tgHaHNaOaANaPaQN:tgPaPNMMgOJbbbb9BmbarcafaDcltfgkaCaO:rgO:vgCUdwakaPaO:vgPUdlakaHaO:vgHUdbakaCaXNaHamNazaPNMM:mUdxaDcefhDkaecxfheaqcifgqad6mbkab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbaDTmecbhearcbBd3ar9cb83iwar9cb83ibaravalaoarc3fcbaiz:kjjjbarIdwhLarIdlhKarIdbhYar9cb83ijcarcbBd1car9cb83i;GnarcbBd;Oninarc:G;abfaefcFFF97Bdbarc;a;abfaefcFFF;7rBdbaeclfgecx9hmbkcbhqinarcafaqcltfgeIdwhXaeIdlhHaeIdbhPc:G:G:cjbhvcbheinaqhwdnavcwfIdbaXNavIdbaPNaHavclfIdbNMMgmarc;a;abfaefgkIdbgC9Dgxmbarcj;bbfaefydbhwkarcj;bbfaefawBdbdndnamarc:G;abfaefgwIdbgz9ETmbamJbbbbMhzaqhsxekarc;G;abfaefydbhskawazUdbarc;G;abfaefasBdbakamaCaxEUdbavcxfhvaeclfgecx9hmbkaqcefgqaD9hmbkJbbbbhmcbhsarc;G;abfhearcj;bbfhvcbhwinarcafaeydbcltfgkIdwarcafavydbcltfgxIdw:tgzazNakIdbaxIdb:tgzazNakIdlaxIdl:tgzazNMM:rgzamazam9EgkEhmawasakEhsavclfhvaeclfheawcefgwci9hmbkJbbbbhzdnarcafarc;G;abfascdtgvfydbcltfgeIdwarcafarcj;bbfavfydbcltfgvIdwgO:tgCaCNaeIdbavIdbgQ:tgHaHNaeIdlavIdlgA:tgPaPNMMgXJbbbb9ETmbaX:rgzazazM:vhzkamJbbbZNhXaCazNaOMhOaPazNaAMhAaHazNaQMhQarcafheaDhvindnaecwfIdbaO:tgmamNaeIdbaQ:tgzazNaeclfIdbaA:tgCaCNMMg8A:rgHaX9ETmbJbbbbhPdna8AJbbbb9ETmbaHaX:taHaHM:vhPkaXaHMJbbbZNhXaPamNaOMhOaPaCNaAMhAaPazNaQMhQkaeczfheavcufgvmbkJbbbbhmdnaOaONaQaQNaAaANMMgzJbbbb9BmbJbbjZaz:r:vhmkaOamNhCaAamNhXaQamNhHJbbjZhmarcafheaDhvinaecwfIdbaCNaeIdbaHNaXaeclfIdbNMMgzamazam9DEhmaeczfheavcufgvmbkabaLUdwabaKUdlabaYUdbabarIdxUdxdndnamJ;n;m;m899FmbJbbbbhzarcafheinaecxfIdbaLaecwfIdbgPNaYaeIdbgONaKaeclfIdbgANMMMaCaPNaHaONaXaANMM:vgPazaPaz9EEhzaeczfheaDcufgDmbkabaCUd8KabaXUdaabaHUd3abaLaCazN:tUdKabaKaXazN:tUdCabaYaHazN:tUdzabJbbjZamamN:t:rgmUdydndnaCJbbj:;aCJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aCJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohexekcjjjj94hekabae86b8UdndnaXJbbj:;aXJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aXJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohvxekcjjjj94hvkabav86bRdndnaHJbbj:;aHJbbj:;9GEgzJbbjZazJbbjZ9FEJbb;:9cNJbbbZJbbb:;aHJbbbb9GEMgz:lJbbb9p9DTmbaz:Ohwxekcjjjj94hwkabaw86b8SdndnaecKtcK91:YJbb;:9c:vaC:t:lavcKtcK91:YJbb;:9c:vaX:t:lawcKtcK91:YJbb;:9c:vaH:t:lamMMMJbb;:9cNJbbjZMgm:lJbbb9p9DTmbam:Ohexekcjjjj94hekaecFbaecFb9iEhexekabcjjj;8iBdycFbhekabae86b8Vxekab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbkarc:G;bbf8Kjjjjbk;wwoouo99eue99duv998Jjjjjbcje9Rgr9cb83i9Gar9cb83i9Oar9cb83i9WcbhwarcbBd94ar9cb83inar9cb83i9iar9cb83i9qarcbBd9yinarawfcFFF97BdbarcafawfcFFF;7rBdbawclfgwc39hmbkavcd4hDaicd4hqdnadTmbcbhkinakhxdnaoTmbaoakcdtfydbhxkaeaxaq2cdtfgwIdwhmawIdlhPawIdbhsalaxaD2cdtfIdbhzcbhwc:G:G:cjbhvinazavcwfIdbamNavIdbasNavclfIdbaPNMMgHMhOaxhidnaHaz:tgHarcafawfgAIdbgC9DgXmbarc;Gbfawfydbhikarc;GbfawfaiBdbaxhidnaOarawfgQIdbgL9Embarc;abfawfydbhiaLhOkaQaOUdbarc;abfawfaiBdbaAaHaCaXEUdbavcxfhvawclfgwc39hmbkakcefgkad9hmbkkJbbbbhOcbhXarc;Gbfhwarc;abfhvcbhiinalavydbgxaD2cdtfIdbalawydbgAaD2cdtfIdbaeaxaq2cdtfgxIdwaeaAaq2cdtfgAIdw:tgzazNaxIdbaAIdb:tgzazNaxIdlaAIdl:tgzazNMM:rMMgzaOazaO9EgxEhOaiaXaxEhXavclfhvawclfhwaicefgicr9hmbkJbbbbhzdnaearc;abfaXcdtgvfydbgiaq2cdtfgwIdwaearc;Gbfavfydbgvaq2cdtfgrIdwgm:tgHaHNawIdbarIdbgs:tgLaLNawIdlarIdlgK:tgPaPNMMgCJbbbb9ETmbaC:rgzalaiaD2cdtfIdbMalavaD2cdtfIdb:tazazM:vhzkaOJbbbZNhCaHazNamMhmaPazNaKMhPaLazNasMhsdnadTmbcbhraohvinarhwdnaoTmbavydbhwkdnalawaD2cdtfIdbgYaeawaq2cdtfgwIdwam:tgOaONawIdbas:tgzazNawIdlaP:tgHaHNMMg8A:rgKMgEaC9ETmbJbbbbhLdna8AJbbbb9ETmbaEaC:taKaKM:vhLkaLaONamMhmaLaHNaPMhPaLazNasMhsaYaCaKMMJbbbZNhCkavclfhvadarcefgr9hmbkkabaCUdxabamUdwabaPUdlabasUdbk:reevu8Jjjjjbcj8W9Rgr8Kjjjjbaici2hwcbhDdnaiTmbarhiawhqinaiaeadRbbgkcdtfydbBdbaDakcefgkaDak0EhDaiclfhiadcefhdaqcufgqmbkkabarawaeaDalaoz:jjjjbarcj8Wf8Kjjjjbk:Ceeeu8Jjjjjbca9Rgo8Kjjjjbab9cb83dyab9cb83daab9cb83dKab9cb83dzab9cb83dwab9cb83dbdnadTmbaocbBd3ao9cb83iwao9cb83ibaoaeadaialaoc3falEavcbalEcbz:kjjjbabao8Pib83dbabao8Piw83dwkaocaf8Kjjjjbk::meQu8Jjjjjbcjz9Rgv8KjjjjbcbhoavcjPfcbaez:tjjjb8Aavcjxfcbaez:tjjjb8AdnaiTmbadhoaihrinavcjxfaoRbbfgwawRbbcef86bbavcjxfaocefRbbfgwawRbbcef86bbavcjxfaocdfRbbfgwawRbbcef86bbaocifhoarcufgrmbkcbhDcjehoadhqcehkindndnalTmbcbhxcuhmaqhrakhwcuhPinawcufamaoavcjPfarcefRbbgsfRbb9RcFeGgzci6aoavcjPfarRbbgHfRbb9RcFeGgOci6faoavcjPfarcdfRbbgAfRbb9RcFeGgCci6fgXcOtaOcFr7azaCf9RcwtVavcjxfaAfRbbgzavcjxfaHfRbbgHavcjxfasfRbbgsaHas6Egsazas6EcFe7VgsaP9kgzEhmaXcd6gHaxcefgOal9iVce9hmdasaPazEhPaxaOaHEhxarcifhrawai6hsawcefhwasmbxdkkcuhmaqhrakhwcuhxinawcufamaoavcjPfarcefRbbfRbb9RcFeGci6aoavcjPfarRbbfRbb9RcFeGci6faoavcjPfarcdfRbbfRbb9RcFeGci6fgPax9kgsEhmaPce0meaPaxasEhxarcifhrawai6hPawcefhwaPmbkkadamci2fgrcdfRbbhwarcefRbbhxarRbbhPadaDci2fgrcifaramaD9Rci2z:wjjjb8AaPavcjPffaocefgo86bbaPavcjxffgmamRbbcuf86bbaxavcjPffao86bbaxavcjxffgmamRbbcuf86bbarcdfaw86bbarcefax86bbaraP86bbawavcjPffao86bbawavcjxffgrarRbbcuf86bbaqcifhqakcefhkaDcefgDai9hmbkcbhzdnalcb9mmbcbhsavcjPfcbaez:tjjjb8Aadcvfhlinadasci2fgxcefgDRbbhoaxcdfgqRbbhrdndnavcjPfaxRbbgmfRbbmbavcjPfarfRbbhwdndndnavcjPfaofRbbTmbawcFeGTmexikawcFeGmdascefgAai9pmdasc980mdascifhQcbhLarcFeGhCamcFeGhXalhwcbhKcbhYinawcufRbbhPawRbbhOcehkdndnawc9:fRbbgHao9hmbaPcFeGamSmekdnaPcFeGao9hmbaOcFeGamSmekaHamSaOcFeGaoSGhkkceh8AaYceGhYdndnaHar9hmbaPcFeGaoSmekdnaPcFeGar9hmbaOcFeGaoSmekaHaoSaOcFeGarSGh8AkakaYVhYaLaHcFeGgHaXSaPcFeGgPaCSGaPaXSaOcFeGgPaCSGVaHaCSaPaXSGVVhLa8AaKceGVhKdnaAcefgPai9pmbawcifhwaAaQ6hHaPhAaHmekkaYTmeaKmekarhwaohPaohHarhOamhrxdkdnaYTaLVceGTmbaYaKTVaLVceGmekamhwarhParhHamhOaohrxekaohwamhPamhHaohOkavcjPfarfce86bbavcjPfawfce86bbaxaH86bbaqar86bbaDaO86bbavcjPfaPfce86bbalcifhlascefgsai9hmbkkavcFeaecetz:tjjjbhwaici2hrindnawadRbbgmcetfgx8Uebgocu9kmbaxaz87ebawcjlfazcdtfabamcdtfydbBdbazhoazcefhzkadao86bbadcefhdarcufgrmbkazcdthokabavcjlfaozMjjjb8Aavcjzf8KjjjjbkObabaiaeadcbz:njjjbk;daiLui9:m998Jjjjjbc;Wb9RgD8KjjjjbcbhqaDcxfcbc;Kbz:tjjjb8AaDaocbyd;0:G:cjbHjjjjbbgkBdxaDceBd2akcbaoz:tjjjbhxaDcuadcdtadcFFFFi0Ecbyd;0:G:cjbHjjjjbbgmBdzaDcdBd2aDcualcefgdcdtadcFFFFi0EgPcbyd;0:G:cjbHjjjjbbgsBdCaDciBd2awci9UhzcbhkdnalTmbcbhHcbhOcbhkinasaOcdtgdfgAakBdbdndnaiadfgCydbmbcbhXxekaeaHcdtfhdcbhQinamakgLcdtfadydbgkBdbaxakfgkRbbhKakce86bbadclfhdaLaK9RcefhkaQcefgQaCydbgX6mbkaAydbgdak9pmbaLcu7adaKffhQamadcdtfhdinaxadydbfcb86bbadclfhdaQcefgQmbkaCydbhXkaXaHfhHaOcefgOal9hmbkkasalcdtfakBdbaDcuaocefgdcdtadcFFFFi0Ecbyd;0:G:cjbHjjjjbbgdBdKaDclBd2adcbaocdtgXz:tjjjbhAdnalTmbasydbhQcbhKindnaQgkasaKcefgKcdtfgLydbgQ9pmbamakcdtfhdinaAadydbcdtfgQaQydbcefBdbadclfhdakcefgkaLydbgQ6mbkkaKal9hmbkalcufhxasydbhdcbhqcbhLincbhkdnasaLcefgLcdtfydbgKad9nmbaKad9RhQamadcdtfhdcbhkinakaAadydbcdtfydbfcufhkadclfhdaQcufgQmbkakaxakax6EhkkakaqfhqaKhdaLal9hmbkkaDaPcbyd;0:G:cjbHjjjjbbgeBd3aDcvBd2aDcuaqcdtaqcFFFFi0Egdcbyd;0:G:cjbHjjjjbbgYBdaaDcoBd2aDadcbyd;0:G:cjbHjjjjbbg8ABd8KaDcrBd2cbhddnaoTmbcbhkaAhdinadydbhQadakBdbadclfhdaQakfhkaocufgombkcuakcdtakcFFFFi0EhdkaDadcbyd;0:G:cjbHjjjjbbgiBdyaDcwBd2dnalTmbasydbhQcbhxindnaQgkasaxgLcefgxcdtfgKydbgQ9pmbamakcdtfhdinaAadydbcdtfgQaQydbgQcefBdbaiaQcdtfaLBdbadclfhdakcefgkaKydbgQ6mbkkaxal9hmbkkaAclfaAaXz:wjjjb8AcbhxaAcbBdbaDcualcdtgEalcFFFFi0Eg3cbyd;0:G:cjbHjjjjbbgdBd8SaDcDBd2adcFeaEz:tjjjbhoaecbBdbdnalTmbcbhdincbhLdnasaxcdtgQfydbgqasaxcefg5cdtg8EfgPydbgk9pmba8AadcdtgdfhHaYadfhOaeaQfh8FcbhLindnaAamaqcdtfydbcdtfgdydbgQadclfgKydb9pmbaiaQcdtfhdindnadydbgkaxSmbdnaoakcdtfgXydbgCaL9pmbaOaCcdtgCfydbak9hmbaHaCfgkakydbcefBdbxekaXaLBdbaOaLcdtgXfakBdbaHaXfceBdbaLcefhLkadclfhdaQcefgQaKydb6mbkaPydbhkkaqcefgqak6mbka8Fydbhdkaea8EfaLadfgdBdba5hxa5al9hmbkkazawfhqcbhAaocbyd;4:G:cjbH:bjjjbbaDcwBd2aicbyd;4:G:cjbH:bjjjbbaDcrBd2aDcualcvtgdalcFFFZ0Ecbyd;0:G:cjbHjjjjbbgkBdyaDcwBd2akcbadz:tjjjbhkaDcualcitalcFFFFe0Ecbyd;0:G:cjbHjjjjbbgHBd8SaDcDBd2aDa3cbyd;0:G:cjbHjjjjbbgdBd8WaDcqBd2adcbaEz:tjjjbhXdndndndnalTmbarcd4hCal:Tha9cbhhinakahgg:Ngdcvtfgo9cFFFF8F83dlaoadBdbaoasag9ce98gh:NcdtfgQydbasadcdtfgdydb9RgOBdxdnavTmbJbbbbh8JJbbbbh8KJbbbbh8LJbbbbh8MdnaQydbgKadydbgLSmbJbbbbh8MamaLcdtfgdhQaKaL9RgKhxJbbbbh8NJbbbbh8Jina8JavaQydbaC2cdtfgLIdwMh8Ja8NaLIdlMh8Na8MaLIdbMh8MaQclfhQaxcufgxmbka8JaK:Zgy:vh8La8Nay:vh8Ka8May:vh8JJbbbbh8MinavadydbaC2cdtfgQIdwa8L:tg8Na8NNaQIdba8J:tg8Na8NNaQIdla8K:tg8Na8NNMMg8Na8Ma8Ma8N9DEh8MadclfhdaKcufgKmbka8M:rh8Mkaoa8MUd3aoa8LUdKaoa8KUdCaoa8JUdzkaHaAcitfaO:T9ca:gag:egg83dbdnaATmbaAhdinaHadcufce4gQcitfgLydlaO9mmeaHadcitfaL8Pdb83dbaLag83dbaQhdaQmbkkaAcefhAahaa9smbkalhsinaHydbhPaHaHascufgmcitfg58Pdb83dbdnamcd6mbcbhKcehQcbhdincbhLdnaKcdfgKam9pmbaHaKcitfydlaHaQcitfydl9ihLkadcithKaHaLaQfgdcitfgQydlaHaKfgLydl9omeaL8PdbhgaLaQ8Pdb83dbaQag83dbadcetgKceVgQam6mbkkdndnakaPcvtfgCydwgQmbamhsxekaPhddnaPcb9ombamhsxekinakadcvtfgdcuBdbadydlgdcu9kmbkdnaQaw6mbamhsxekJbbjZaCydx:Y:r:vh8LaPhoindnaeaocdtfgOydbgLaOydlgKSmbaYaLcdtgQfhda8AaQfhQindnakadydbcvtfydbgxcb9imbaXaxcdtfgKaKydbaQydbfBdbaOydlhKkadclfhdaQclfhQaLcefgLaK9hmbkkakaocvtfydlgocu9kmbkdndnavTmbcbhAJbbbbh8JcuhoaPhiindnaeaicdtfgxydbgLaxydlSmbaYaLcdtfhdindnakadydbcvtfydbgQcb9imbaXaQcdtfgKydbgOTmbaKcbBdbakaQcvtfgKydwaCydwfaq0mba8LJbbjZaKydx:Y:r:vMaO:YNh8KdnaCId3g8NaKIdKaCIdK:tg8Ma8MNaKIdzaCIdz:tg8Ma8MNaKIdCaCIdC:tg8Ma8MNMM:rgyMaKId3g8M9Dmba8MayMhya8Nh8Maya8N9Dmba8NayMJbbbZNh8Mka8Ka8Na8M:vJ;n;m;m8:NJbbjZMJbbjZa8MJbbbb9EENg8Ma8Ja8Ma8J9EgKEh8JaQaoaKEhoaOaAaKEhAkadclfhdaLcefgLaxydl9hmbkkakaicvtfydlgicu9kmbxdkkcbhAJbbbbh8McuhoaPhiindnaeaicdtfgKydbgLaKydlSmbaYaLcdtfhdindnakadydbcvtfydbgQcb9imbaXaQcdtfgxydbgOTmbaxcbBdbakaQcvtfgxydwaCydwfaq0mba8LJbbjZaxydx:Y:r:vMaO:YNg8Na8Ma8Na8M9EgxEh8MaQaoaxEhoaOaAaxEhAkadclfhdaLcefgLaKydl9hmbkkakaicvtfydlgicu9kmbkkdnaocu9hmbamhsxekaPhdinakadcvtfgQydlgdcu9kmbkaCaCydwakaocvtfgLydwfBdwaCaCydxaLydxfgdaA9RceadaA0EBdxaQaoBdlaLcbBdwaLcbBdxaPhddnavTmbdndndnaCId3g8LaLIdKg8PaCIdKgI:tg8Na8NNaLIdzg8RaCIdzg8S:tg8Ja8JNaLIdCgRaCIdCg8U:tg8Ka8KNMMg8V:rgyMaLId3g8M9DTmbaCa8PUdKaCaRUdCaCa8RUdzxeka8MayMg8Pa8L9ETmeJbbbbh8Mdna8VJbbbb9ETmba8Pa8L:tayayM:vh8MkaCa8Na8MNaIMUdKaCa8Ka8MNa8UMUdCaCa8Ja8MNa8SMUdza8La8PMJbbbZNh8MkaCa8MUd3kaLcbBd3aPhdkinakadcvtfgdaPBdbadydlgdcu9kmbka5aCydxgL:T9ca:gaP:T:egg83dbdnammbcehsxekinaHamcufce4gdcitfgQydlaL9mmeaHamcitfaQ8Pdb83dbaQag83dbadhmadmbkkasmbkavTmdakcwfhdcbhQcbhLindnadydbTmbaHaQcdtfaLBdbaQcefhQkadcafhdalaLcefgL9hmbxdkkcbhQavTmdkakaHaQawaqcbz:qjjjbkdnalmbcbhQxekcbhLcbhQindnakaLcvtfydwTmbaLhddnaLcb9imbinabadcdtfaQBdbakadcvtfydlgdcu9kmbkkaQcefhQkaLcefgLal9hmbkkc8KhdinaDcxfadfydbcbyd;4:G:cjbH:bjjjbbadc98fgdc989hmbkaDc;Wbf8KjjjjbaQk;Hwlwue99dux998Jjjjjbca9Rgo8KjjjjbdnadTmbincbhraehwadgDhdinabawydbcvtfydwarfhrawclfhwadcufgdmbkdndnaDcD6mbaral0mekcbhqindnabaeaqcdtfydbgkcvtfgxydwgmTmbamai9pmbJbbj:;hPcuhvaehwaDhrindnakawydbgdSmbabadcvtfgsydwgzTmbazamfal0mbdnaxId3gHasIdKaxIdK:tgOaONasIdzaxIdz:tgOaONasIdCaxIdC:tgOaONMM:rgAMasId3gO9DmbaOaAMhAaHhOaAaH9DmbaHaAMJbbbZNhOkaHaO:vJbbbbaOJbbbb9EEgOaPaOaP9EgsEhPadavasEhvkawclfhwarcufgrmbkavhwavcuSmbinabawcvtfgrydlgwcu9kmbkabavcvtfgwawydwamfBdwarakBdlaxcbBdwdndndnawId3gCaxIdKgXawIdKgQ:tgHaHNaxIdzgLawIdzgK:tgPaPNaxIdCgYawIdCg8A:tgAaANMMgE:rg3MaxId3gO9DTmbawaXUdKawaYUdCawaLUdzxekaOa3MgXaC9ETmeJbbbbhOdnaEJbbbb9ETmbaXaC:ta3a3M:vhOkawaHaONaQMUdKawaAaONa8AMUdCawaPaONaKMUdzaCaXMJbbbZNhOkawaOUd3kaxcbBd3kaqcefgqaD9hmbxikkcbhsaocbBdKao9cb83izaocbBdwao9cb83ibJbbjZhCJbbjZhAinabaeascdtfydbcvtfczfhdcbhwinaoczfawfgradawfIdbgOarIdbgH:tgPaANaHMgHUdbaoawfgraPaOaH:tNarIdbMUdbawclfgwcx9hmbkJbbjZaCJbbjZMgC:vhAascefgsaD9hmbkcbhraoczfcbcecdaoIdlgOaoIdwgH9GEgwaoIdbgPaH9GEawaPaO9GEcdtgzfIdbhOaehwaDhdinaearcdtfgsydbhxasawydbgkBdbawaxBdbarabakcvtfazfIdzaO9Dfhrawclfhwadcufgdmbkdndnarcv6mbavc8N9kmbaDar9Rgdcl0mekaDaDce4gr9Rhdkabaearaialavcefgvz:qjjjbaearcdtfheadmbkkaocaf8Kjjjjbk9teiucbcbyd;8:G:cjbgeabcifc98GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabk9teiucbcbyd;8:G:cjbgeabcrfc94GfgbBd;8:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikTeeucbabcbyd;8:G:cjbge9Rcifc98GaefgbBd;8:G:cjbdnabZbcztge9nmbabae9RcFFifcz4nb8Akk:3qeludndnadch6mbadTmeabaead;8qbbabskabaeSmbdnaeadabfgi9Rcbadcet9R0mbadTmeabaead;8qbbabskaeab7ciGhldndndnabae9pmbdnalTmbadhvabhixikdnabciGmbadhvabhixdkadTmiabaeRbb86bbadcufhvdnabcefgiciGmbaecefhexdkavTmiabaeRbe86beadc9:fhvdnabcdfgiciGmbaecdfhexdkavTmiabaeRbd86bdadc99fhvdnabcifgiciGmbaecifhexdkavTmiabaeRbi86biabclfhiaeclfheadc98fhvxekdnalmbdnaiciGTmbadTmlabadcufgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc9:fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc99fgifglaeaifRbb86bbdnalciGmbaihdxekaiTmlabadc98fgdfaeadfRbb86bbkadcl6mbdnadc98fgocxGcxSmbaocd4cefciGhiaec98fhlabc98fhvinavadfaladfydbBdbadc98fhdaicufgimbkkaocx6mbaec9Wfhvabc9WfhoinaoadfgicxfavadfglcxfydbBdbaicwfalcwfydbBdbaiclfalclfydbBdbaialydbBdbadc9Wfgdci0mbkkadTmdadhidnadciGglTmbaecufhvabcufhoadhiinaoaifavaifRbb86bbaicufhialcufglmbkkadcl6mdaec98fhlabc98fhvinavaifgecifalaifgdcifRbb86bbaecdfadcdfRbb86bbaecefadcefRbb86bbaeadRbb86bbaic98fgimbxikkavcl6mbdnavc98fglc3Gc3Smbavalcd4cefcrGgdcdt9RhvinaiaeydbBdbaeclfheaiclfhiadcufgdmbkkalc36mbinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaiczfaeczfydbBdbaicCfaecCfydbBdbaicKfaecKfydbBdbaic3faec3fydbBdbaecafheaicafhiavc9Gfgvci0mbkkavTmbdndnavcrGgdmbavhlxekavc94GhlinaiaeRbb86bbaicefhiaecefheadcufgdmbkkavcw6mbinaiaeRbb86bbaicefaecefRbb86bbaicdfaecdfRbb86bbaicifaecifRbb86bbaiclfaeclfRbb86bbaicvfaecvfRbb86bbaicofaecofRbb86bbaicrfaecrfRbb86bbaicwfhiaecwfhealc94fglmbkkabkk:pedbcj:GdktFFuuFFuuFFuubbbbFFuFFFuFFFuFbbbbbbjZbbbbbbbbbbbbbbjZbbbbbbbbbbbbbbjZ86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;86;nAZ86;nAZ86;nAZ86;nA:;bc;0:Gdkxebbbdbbbj:qbb'; // embed! wasm

	var wasmpack = new Uint8Array([
		32, 0, 65, 2, 1, 106, 34, 33, 3, 128, 11, 4, 13, 64, 6, 253, 10, 7, 15, 116, 127, 5, 8, 12, 40, 16, 19, 54, 20, 9, 27, 255, 113, 17, 42, 67,
		24, 23, 146, 148, 18, 14, 22, 45, 70, 69, 56, 114, 101, 21, 25, 63, 75, 136, 108, 28, 118, 29, 73, 115,
	]);

	if (typeof WebAssembly !== 'object') {
		return {
			supported: false,
		};
	}

	var instance;

	var ready = WebAssembly.instantiate(unpack(wasm), {}).then(function (result) {
		instance = result.instance;
		instance.exports.__wasm_call_ctors();
	});

	function unpack(data) {
		var result = new Uint8Array(data.length);
		for (var i = 0; i < data.length; ++i) {
			var ch = data.charCodeAt(i);
			result[i] = ch > 96 ? ch - 97 : ch > 64 ? ch - 39 : ch + 4;
		}
		var write = 0;
		for (var i = 0; i < data.length; ++i) {
			result[write++] = result[i] < 60 ? wasmpack[result[i]] : (result[i] - 60) * 64 + result[++i];
		}
		return result.buffer.slice(0, write);
	}

	function assert(cond) {
		if (!cond) {
			throw new Error('Assertion failed');
		}
	}

	function bytes(view) {
		return new Uint8Array(view.buffer, view.byteOffset, view.byteLength);
	}

	var BOUNDS_SIZE = 48;
	var MESHLET_SIZE = 16;

	function extractMeshlet(buffers, index) {
		var vertex_offset = buffers.meshlets[index * 4 + 0];
		var triangle_offset = buffers.meshlets[index * 4 + 1];
		var vertex_count = buffers.meshlets[index * 4 + 2];
		var triangle_count = buffers.meshlets[index * 4 + 3];

		return {
			vertices: buffers.vertices.subarray(vertex_offset, vertex_offset + vertex_count),
			triangles: buffers.triangles.subarray(triangle_offset, triangle_offset + triangle_count * 3),
		};
	}

	function buildMeshlets(
		fun,
		indices,
		vertex_positions,
		vertex_count,
		vertex_positions_stride,
		max_vertices,
		min_triangles,
		max_triangles,
		parama,
		paramb
	) {
		var sbrk = instance.exports.sbrk;
		var max_meshlets = instance.exports.meshopt_buildMeshletsBound(indices.length, max_vertices, min_triangles);

		// allocate memory
		var meshletsp = sbrk(max_meshlets * MESHLET_SIZE);
		var meshlet_verticesp = sbrk(indices.length * 4);
		var meshlet_trianglesp = sbrk(indices.length);

		var indicesp = sbrk(indices.byteLength);
		var verticesp = sbrk(vertex_positions.byteLength);

		// copy input data to wasm memory
		var heap = new Uint8Array(instance.exports.memory.buffer);
		heap.set(bytes(indices), indicesp);
		heap.set(bytes(vertex_positions), verticesp);

		var count = fun(
			meshletsp,
			meshlet_verticesp,
			meshlet_trianglesp,
			indicesp,
			indices.length,
			verticesp,
			vertex_count,
			vertex_positions_stride,
			max_vertices,
			min_triangles,
			max_triangles,
			parama,
			paramb
		);

		// heap might (will?) have grown -> re-acquire
		heap = new Uint8Array(instance.exports.memory.buffer);

		var meshletBytes = heap.subarray(meshletsp, meshletsp + count * MESHLET_SIZE);
		var meshlets = new Uint32Array(meshletBytes.buffer, meshletBytes.byteOffset, meshletBytes.byteLength / 4).slice();

		for (var i = 0; i < count; ++i) {
			var vertex_offset = meshlets[i * 4 + 0];
			var triangle_offset = meshlets[i * 4 + 1];
			var vertex_count = meshlets[i * 4 + 2];
			var triangle_count = meshlets[i * 4 + 3];

			instance.exports.meshopt_optimizeMeshlet(
				meshlet_verticesp + vertex_offset * 4,
				meshlet_trianglesp + triangle_offset,
				triangle_count,
				vertex_count
			);
		}

		var used_vertices = count ? meshlets[(count - 1) * 4 + 0] + meshlets[(count - 1) * 4 + 2] : 0;
		var used_triangles = count ? meshlets[(count - 1) * 4 + 1] + meshlets[(count - 1) * 4 + 3] * 3 : 0;

		var result = {
			meshlets: meshlets,
			vertices: new Uint32Array(heap.buffer, meshlet_verticesp, used_vertices).slice(),
			triangles: new Uint8Array(heap.buffer, meshlet_trianglesp, used_triangles).slice(),
			meshletCount: count,
		};

		// reset memory
		sbrk(meshletsp - sbrk(0));

		return result;
	}

	function extractBounds(boundsp) {
		var bounds_floats = new Float32Array(instance.exports.memory.buffer, boundsp, BOUNDS_SIZE / 4);

		// see meshopt_Bounds in meshoptimizer.h for layout
		return {
			centerX: bounds_floats[0],
			centerY: bounds_floats[1],
			centerZ: bounds_floats[2],
			radius: bounds_floats[3],
			coneApexX: bounds_floats[4],
			coneApexY: bounds_floats[5],
			coneApexZ: bounds_floats[6],
			coneAxisX: bounds_floats[7],
			coneAxisY: bounds_floats[8],
			coneAxisZ: bounds_floats[9],
			coneCutoff: bounds_floats[10],
		};
	}

	function computeMeshletBounds(buffers, vertex_positions, vertex_count, vertex_positions_stride) {
		var sbrk = instance.exports.sbrk;

		var results = [];

		// allocate memory that's constant for all meshlets
		var verticesp = sbrk(vertex_positions.byteLength);
		var meshlet_verticesp = sbrk(buffers.vertices.byteLength);
		var meshlet_trianglesp = sbrk(buffers.triangles.byteLength);
		var resultp = sbrk(BOUNDS_SIZE);

		// copy vertices to wasm memory
		var heap = new Uint8Array(instance.exports.memory.buffer);
		heap.set(bytes(vertex_positions), verticesp);
		heap.set(bytes(buffers.vertices), meshlet_verticesp);
		heap.set(bytes(buffers.triangles), meshlet_trianglesp);

		for (var i = 0; i < buffers.meshletCount; ++i) {
			var vertex_offset = buffers.meshlets[i * 4 + 0];
			var triangle_offset = buffers.meshlets[i * 4 + 1];
			var triangle_count = buffers.meshlets[i * 4 + 3];

			instance.exports.meshopt_computeMeshletBounds(
				resultp,
				meshlet_verticesp + vertex_offset * 4,
				meshlet_trianglesp + triangle_offset,
				triangle_count,
				verticesp,
				vertex_count,
				vertex_positions_stride
			);

			results.push(extractBounds(resultp));
		}

		// reset memory
		sbrk(verticesp - sbrk(0));

		return results;
	}

	function computeClusterBounds(indices, vertex_positions, vertex_count, vertex_positions_stride) {
		var sbrk = instance.exports.sbrk;

		// allocate memory
		var resultp = sbrk(BOUNDS_SIZE);
		var indicesp = sbrk(indices.byteLength);
		var verticesp = sbrk(vertex_positions.byteLength);

		// copy input data to wasm memory
		var heap = new Uint8Array(instance.exports.memory.buffer);
		heap.set(bytes(indices), indicesp);
		heap.set(bytes(vertex_positions), verticesp);

		instance.exports.meshopt_computeClusterBounds(resultp, indicesp, indices.length, verticesp, vertex_count, vertex_positions_stride);

		var result = extractBounds(resultp);

		// reset memory
		sbrk(resultp - sbrk(0));

		return result;
	}

	function computeSphereBounds(positions, count, positions_stride, radii, radii_stride) {
		var sbrk = instance.exports.sbrk;

		// allocate memory
		var resultp = sbrk(BOUNDS_SIZE);
		var positionsp = sbrk(positions.byteLength);
		var radiip = radii ? sbrk(radii.byteLength) : 0;

		// copy input data to wasm memory
		var heap = new Uint8Array(instance.exports.memory.buffer);
		heap.set(bytes(positions), positionsp);
		if (radii) {
			heap.set(bytes(radii), radiip);
		}

		instance.exports.meshopt_computeSphereBounds(resultp, positionsp, count, positions_stride, radiip, radii ? radii_stride : 0);

		var result = extractBounds(resultp);

		// reset memory
		sbrk(resultp - sbrk(0));

		return result;
	}

	function maxindex(source) {
		var result = 0;
		for (var i = 0; i < source.length; ++i) {
			var index = source[i];
			result = result < index ? index : result;
		}
		return result;
	}

	function partition(cluster_indices, vertex_positions, vertex_count, vertex_positions_stride, target_size) {
		var sbrk = instance.exports.sbrk;

		var cluster_count = cluster_indices.length;
		var total_indices = 0;

		for (var i = 0; i < cluster_count; ++i) {
			total_indices += cluster_indices[i].length;
		}

		// allocate memory
		var resultp = sbrk(cluster_count * 4);
		var indicesp = sbrk(total_indices * 4);
		var countsp = sbrk(cluster_count * 4);
		var verticesp = vertex_positions ? sbrk(vertex_positions.byteLength) : 0;

		// copy input data to wasm memory
		var heap = new Uint8Array(instance.exports.memory.buffer);
		var indices = new Uint32Array(heap.buffer, indicesp, total_indices);
		var counts = new Uint32Array(heap.buffer, countsp, cluster_count);

		var offset = 0;

		for (var i = 0; i < cluster_count; ++i) {
			indices.set(cluster_indices[i], offset);
			counts[i] = cluster_indices[i].length;
			offset += cluster_indices[i].length;
		}

		if (vertex_positions) {
			heap.set(bytes(vertex_positions), verticesp);
		}

		var count = instance.exports.meshopt_partitionClusters(
			resultp,
			indicesp,
			total_indices,
			countsp,
			cluster_count,
			verticesp,
			vertex_count,
			vertex_positions_stride,
			target_size
		);

		// heap might (will?) have grown -> re-acquire
		heap = new Uint8Array(instance.exports.memory.buffer);

		var result = new Uint32Array(heap.buffer, resultp, cluster_count).slice();

		// reset memory
		sbrk(resultp - sbrk(0));

		return [result, count];
	}

	return {
		ready: ready,
		supported: true,
		buildMeshlets: function (indices, vertex_positions, vertex_positions_stride, max_vertices, max_triangles, cone_weight) {
			assert(indices.length % 3 == 0);
			assert(vertex_positions instanceof Float32Array);
			assert(vertex_positions.length % vertex_positions_stride == 0);
			assert(vertex_positions_stride >= 3);
			assert(max_vertices >= 3 && max_vertices <= 256);
			assert(max_triangles >= 1 && max_triangles <= 512);

			cone_weight = cone_weight || 0.0;

			var indices32 = indices.BYTES_PER_ELEMENT == 4 ? indices : new Uint32Array(indices);

			return buildMeshlets(
				instance.exports.meshopt_buildMeshletsFlex,
				indices32,
				vertex_positions,
				vertex_positions.length / vertex_positions_stride,
				vertex_positions_stride * 4,
				max_vertices,
				max_triangles,
				max_triangles,
				cone_weight,
				0.0
			);
		},
		buildMeshletsFlex: function (
			indices,
			vertex_positions,
			vertex_positions_stride,
			max_vertices,
			min_triangles,
			max_triangles,
			cone_weight,
			split_factor
		) {
			assert(indices.length % 3 == 0);
			assert(vertex_positions instanceof Float32Array);
			assert(vertex_positions.length % vertex_positions_stride == 0);
			assert(vertex_positions_stride >= 3);
			assert(max_vertices >= 3 && max_vertices <= 256);
			assert(min_triangles >= 1 && max_triangles <= 512);
			assert(min_triangles <= max_triangles);

			cone_weight = cone_weight || 0.0;
			split_factor = split_factor || 0.0;

			var indices32 = indices.BYTES_PER_ELEMENT == 4 ? indices : new Uint32Array(indices);

			return buildMeshlets(
				instance.exports.meshopt_buildMeshletsFlex,
				indices32,
				vertex_positions,
				vertex_positions.length / vertex_positions_stride,
				vertex_positions_stride * 4,
				max_vertices,
				min_triangles,
				max_triangles,
				cone_weight,
				split_factor
			);
		},
		buildMeshletsSpatial: function (indices, vertex_positions, vertex_positions_stride, max_vertices, min_triangles, max_triangles, fill_weight) {
			assert(indices.length % 3 == 0);
			assert(vertex_positions instanceof Float32Array);
			assert(vertex_positions.length % vertex_positions_stride == 0);
			assert(vertex_positions_stride >= 3);
			assert(max_vertices >= 3 && max_vertices <= 256);
			assert(min_triangles >= 1 && max_triangles <= 512);
			assert(min_triangles <= max_triangles);

			fill_weight = fill_weight || 0.0;

			var indices32 = indices.BYTES_PER_ELEMENT == 4 ? indices : new Uint32Array(indices);

			return buildMeshlets(
				instance.exports.meshopt_buildMeshletsSpatial,
				indices32,
				vertex_positions,
				vertex_positions.length / vertex_positions_stride,
				vertex_positions_stride * 4,
				max_vertices,
				min_triangles,
				max_triangles,
				fill_weight
			);
		},
		extractMeshlet: function (buffers, index) {
			assert(index >= 0 && index < buffers.meshletCount);

			return extractMeshlet(buffers, index);
		},
		computeClusterBounds: function (indices, vertex_positions, vertex_positions_stride) {
			assert(indices.length % 3 == 0);
			assert(indices.length / 3 <= 512);
			assert(vertex_positions instanceof Float32Array);
			assert(vertex_positions.length % vertex_positions_stride == 0);
			assert(vertex_positions_stride >= 3);

			var indices32 = indices.BYTES_PER_ELEMENT == 4 ? indices : new Uint32Array(indices);

			return computeClusterBounds(indices32, vertex_positions, vertex_positions.length / vertex_positions_stride, vertex_positions_stride * 4);
		},
		computeMeshletBounds: function (buffers, vertex_positions, vertex_positions_stride) {
			assert(vertex_positions instanceof Float32Array);
			assert(vertex_positions.length % vertex_positions_stride == 0);
			assert(vertex_positions_stride >= 3);

			return computeMeshletBounds(buffers, vertex_positions, vertex_positions.length / vertex_positions_stride, vertex_positions_stride * 4);
		},
		computeSphereBounds: function (positions, positions_stride, radii, radii_stride) {
			assert(positions instanceof Float32Array);
			assert(positions.length % positions_stride == 0);
			assert(positions_stride >= 3);
			assert(!radii || radii instanceof Float32Array);
			assert(!radii || radii.length % radii_stride == 0);
			assert(!radii || radii_stride >= 1);
			assert(!radii || positions.length / positions_stride == radii.length / radii_stride);

			radii_stride = radii_stride || 0;

			return computeSphereBounds(positions, positions.length / positions_stride, positions_stride * 4, radii, radii_stride * 4);
		},
		partitionClusters: function (cluster_indices, vertex_positions, vertex_positions_stride, target_size) {
			assert(Array.isArray(cluster_indices));
			assert(!vertex_positions || vertex_positions instanceof Float32Array);
			assert(!vertex_positions || vertex_positions.length % vertex_positions_stride == 0);
			assert(!vertex_positions || vertex_positions_stride >= 3);
			assert(target_size > 0);

			vertex_positions_stride = vertex_positions_stride || 0;

			var vertex_count = vertex_positions ? vertex_positions.length / vertex_positions_stride : 0;

			// without vertex positions, vertex count is determined by the largest index
			if (!vertex_positions) {
				for (var i = 0; i < cluster_indices.length; ++i) {
					var maxv = maxindex(cluster_indices[i]) + 1;
					vertex_count = vertex_count < maxv ? maxv : vertex_count;
				}
			}

			return partition(cluster_indices, vertex_positions, vertex_count, vertex_positions_stride * 4, target_size);
		},
	};
})();

export { MeshoptClusterizer };
