// options.js — 所有模块参数定义（§双语升级：text:{en,zh} + synonyms:{safe,full}）
// imageTypes: 'main' | 'model' | 'scene' | 'detail'

const IMAGE_TYPES = [
  { id: 'main',   label: '电商主图' },
  { id: 'model',  label: '模特上身图' },
  { id: 'scene',  label: '场景氛围图' },
  { id: 'detail', label: '细节特写图' }
]

const MODULES = [

  // ── M1 摄影类型 ─────────────────────────────
  {
    id: 'photography',
    name: '摄影类型',
    appliesTo: ['main','model','scene','detail'],
    fields: [
      {
        id: 'photo_usage',
        name: '拍摄用途',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'ecom_main',   label: '电商产品主图',   en: 'e-commerce product main image',
            text: { en: 'an e-commerce main product listing image', zh: '电商产品主图' },
            normalSentence: 'an e-commerce main product listing image', shortPhrase: 'product listing', keyword: 'e-commerce' },
          { value: 'ecom_detail', label: '电商详情页配图', en: 'e-commerce detail page image',
            text: { en: 'an e-commerce product detail page image', zh: '电商详情页配图' },
            normalSentence: 'an e-commerce product detail page image', shortPhrase: 'detail page', keyword: 'detail page' },
          { value: 'ad_promo',    label: '广告宣传图',     en: 'advertising promotional image',
            text: { en: 'an advertising and promotional campaign image', zh: '广告宣传图' },
            normalSentence: 'an advertising and promotional campaign image', shortPhrase: 'promotional', keyword: 'advertising' },
          { value: 'lookbook',    label: '品牌lookbook图', en: 'brand lookbook image',
            text: { en: 'a brand lookbook editorial image', zh: '品牌lookbook图' },
            normalSentence: 'a brand lookbook editorial image', shortPhrase: 'lookbook editorial', keyword: 'lookbook' },
          { value: 'social',      label: '社交媒体内容图', en: 'social media content image',
            text: { en: 'a social media lifestyle content image', zh: '社交媒体内容图' },
            normalSentence: 'a social media lifestyle content image', shortPhrase: 'social content', keyword: 'social media' }
        ]
      },
      {
        id: 'photo_method',
        name: '拍摄方式',
        type: 'radio',
        appliesTo: ['main'],
        options: [
          { value: 'flat_lay',  label: '平铺平摄', en: 'flat lay from directly above',
            text: { en: 'a flat lay arrangement shot from directly above', zh: '平铺平摄' },
            normalSentence: 'a flat lay arrangement shot from directly above', shortPhrase: 'flat lay overhead', keyword: 'flat lay' },
          { value: 'hanging',   label: '悬挂',     en: 'garment hanging naturally',
            text: { en: 'the garment hanging naturally to showcase its silhouette', zh: '悬挂' },
            normalSentence: 'the garment hanging naturally to showcase its silhouette', shortPhrase: 'hanging display', keyword: 'hanging' },
          { value: 'mannequin', label: '人台',     en: 'dressed on a mannequin',
            text: { en: 'the garment dressed on a clean mannequin form', zh: '人台' },
            normalSentence: 'the garment dressed on a clean mannequin form', shortPhrase: 'on mannequin', keyword: 'mannequin' }
        ]
      },
      {
        id: 'photo_method_model',
        name: '拍摄方式',
        type: 'radio',
        appliesTo: ['model'],
        options: [
          { value: 'studio_stand',  label: '正拍竖站姿',   en: 'studio model standing upright facing camera',
            text: { en: 'a studio shoot with model standing upright facing camera', zh: '正拍竖站姿' },
            normalSentence: 'a studio shoot with model standing upright facing camera', shortPhrase: 'studio standing pose', keyword: 'studio stand' },
          { value: 'studio_active', label: '正拍动态',     en: 'studio model with dynamic pose',
            text: { en: 'a studio shoot with model captured in a dynamic motion pose', zh: '正拍动态' },
            normalSentence: 'a studio shoot with model captured in a dynamic motion pose', shortPhrase: 'dynamic studio pose', keyword: 'dynamic pose' },
          { value: 'outdoor',       label: '户外实景拍',   en: 'outdoor real-location shoot',
            text: { en: 'an outdoor real-location fashion shoot with natural environment context', zh: '户外实景拍' },
            normalSentence: 'an outdoor real-location fashion shoot with natural environment context', shortPhrase: 'outdoor location shoot', keyword: 'outdoor shoot' },
          { value: 'indoor_scene',  label: '室内场景拍',   en: 'indoor scene shoot',
            text: { en: 'an indoor styled scene shoot with interior atmosphere', zh: '室内场景拍' },
            normalSentence: 'an indoor styled scene shoot with interior atmosphere', shortPhrase: 'indoor scene shoot', keyword: 'indoor scene' }
        ]
      },
      {
        id: 'photo_method_scene',
        name: '拍摄方式',
        type: 'radio',
        appliesTo: ['scene'],
        options: [
          { value: 'indoor_natural', label: '室内自然光场景', en: 'indoor natural light scene',
            text: { en: 'an indoor setting with soft natural light atmosphere', zh: '室内自然光场景' },
            normalSentence: 'an indoor setting with soft natural light atmosphere', shortPhrase: 'indoor natural light', keyword: 'indoor natural' },
          { value: 'outdoor_natural',label: '户外自然场景',   en: 'outdoor natural environment',
            text: { en: 'an outdoor natural environment setting', zh: '户外自然场景' },
            normalSentence: 'an outdoor natural environment setting', shortPhrase: 'outdoor natural setting', keyword: 'outdoor natural' },
          { value: 'golden_hour',    label: '黄金时段户外',   en: 'golden hour outdoor setting',
            text: { en: 'a golden hour outdoor setting with warm luminous atmosphere', zh: '黄金时段户外' },
            normalSentence: 'a golden hour outdoor setting with warm luminous atmosphere', shortPhrase: 'golden hour outdoor', keyword: 'golden hour' },
          { value: 'urban_street',   label: '城市街头场景',   en: 'urban street setting',
            text: { en: 'an urban street setting with authentic city context', zh: '城市街头场景' },
            normalSentence: 'an urban street setting with authentic city context', shortPhrase: 'urban street setting', keyword: 'urban street' },
          { value: 'minimal_arch',   label: '极简建筑空间',   en: 'minimal architectural space',
            text: { en: 'a minimal clean architectural space setting', zh: '极简建筑空间' },
            normalSentence: 'a minimal clean architectural space setting', shortPhrase: 'minimal architecture', keyword: 'minimal space' }
        ]
      },
      {
        id: 'photo_method_detail',
        name: '拍摄方式',
        type: 'radio',
        appliesTo: ['detail'],
        options: [
          { value: 'flat_detail',   label: '平摊局部特写', en: 'flat lay partial close-up',
            text: { en: 'a flat lay partial close-up composition', zh: '平摊局部特写' },
            normalSentence: 'a flat lay partial close-up composition', shortPhrase: 'flat close-up', keyword: 'flat detail' },
          { value: 'folded_detail', label: '折叠局部特写', en: 'folded partial close-up showing layers',
            text: { en: 'a folded fabric close-up showing natural material layers', zh: '折叠局部特写' },
            normalSentence: 'a folded fabric close-up showing natural material layers', shortPhrase: 'folded close-up', keyword: 'folded detail' },
          { value: 'layered_detail',label: '叠加局部特写', en: 'layered close-up showing fabric cross-section',
            text: { en: 'a layered cross-section close-up revealing fabric construction', zh: '叠加局部特写' },
            normalSentence: 'a layered cross-section close-up revealing fabric construction', shortPhrase: 'layered section', keyword: 'layered detail' },
          { value: 'macro_detail',  label: '微距特写',     en: 'macro close-up',
            text: { en: 'an extreme macro close-up revealing every surface detail', zh: '微距特写' },
            normalSentence: 'an extreme macro close-up revealing every surface detail', shortPhrase: 'macro close-up', keyword: 'macro' }
        ]
      },
      {
        id: 'photo_style',
        name: '画面风格基调',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'standard',    label: '标准商拍风格',   en: 'standard commercial photography style',
            text: { en: 'standard product photography', zh: '标准商拍风格' },
            fullSentence: 'clean commercial photography style', normalSentence: 'standard product photography', shortPhrase: 'clean commercial', keyword: 'commercial',
            synonyms: {
              safe: [
                { en: 'polished commercial photography aesthetic', zh: '精致商业摄影美学' },
                { en: 'crisp professional product photography style', zh: '干净专业的产品摄影风格' }
              ],
              full: [
                { en: 'polished commercial photography aesthetic', zh: '精致商业摄影美学' },
                { en: 'crisp professional product photography style', zh: '干净专业的产品摄影风格' },
                { en: 'clean e-commerce photography with neutral presentation', zh: '干净中性的电商摄影呈现' },
                { en: 'standard studio commercial quality', zh: '标准棚拍商业质感' }
              ]
            }
          },
          { value: 'minimal',     label: '简约极简风',     en: 'clean minimalist style',
            text: { en: 'minimal aesthetic', zh: '简约极简风' },
            fullSentence: 'clean minimalist style with intentional negative space', normalSentence: 'minimal aesthetic', shortPhrase: 'minimalist', keyword: 'minimal',
            synonyms: {
              safe: [
                { en: 'refined stripped-back aesthetic with quiet elegance', zh: '精炼克制、静谧优雅的美学' },
                { en: 'uncluttered pure visual environment', zh: '无杂感的纯净视觉空间' }
              ],
              full: [
                { en: 'refined stripped-back aesthetic with quiet elegance', zh: '精炼克制、静谧优雅的美学' },
                { en: 'uncluttered pure visual environment', zh: '无杂感的纯净视觉空间' },
                { en: 'quietly elegant minimal composition', zh: '安静优雅的极简构图' },
                { en: 'restrained clean visual style with breathing room', zh: '有留白感的克制简洁视觉风格' }
              ]
            }
          },
          { value: 'editorial',   label: '杂志editorial风', en: 'editorial fashion magazine style',
            text: { en: 'editorial style', zh: '杂志editorial风' },
            fullSentence: 'editorial fashion magazine aesthetic with layered visual interest', normalSentence: 'editorial style', shortPhrase: 'editorial', keyword: 'editorial',
            synonyms: {
              safe: [
                { en: 'high-fashion editorial composition with intentional drama', zh: '具有刻意戏剧感的高端时尚大片构图' },
                { en: 'magazine-quality editorial styling with artistic depth', zh: '杂志级大片造型，具有艺术深度' }
              ],
              full: [
                { en: 'high-fashion editorial composition with intentional drama', zh: '具有刻意戏剧感的高端时尚大片构图' },
                { en: 'magazine-quality editorial styling with artistic depth', zh: '杂志级大片造型，具有艺术深度' },
                { en: 'fashion editorial visual language with considered styling', zh: '用心营造的时装大片视觉语言' }
              ]
            }
          },
          { value: 'korean',      label: '韩系清淡风',     en: 'Korean-style soft and airy aesthetic',
            text: { en: 'Korean minimal aesthetic', zh: '韩系清淡风' },
            fullSentence: 'Korean-style soft and airy lifestyle aesthetic', normalSentence: 'Korean minimal aesthetic', shortPhrase: 'Korean soft aesthetic', keyword: 'Korean style',
            synonyms: {
              safe: [
                { en: 'gentle Korean aesthetic with soft pastel undertones', zh: '温柔的韩系美学，淡雅粉彩底调' },
                { en: 'delicate Korean lifestyle photography feel', zh: '精致的韩系生活摄影感' }
              ],
              full: [
                { en: 'gentle Korean aesthetic with soft pastel undertones', zh: '温柔的韩系美学，淡雅粉彩底调' },
                { en: 'delicate Korean lifestyle photography feel', zh: '精致的韩系生活摄影感' },
                { en: 'soft Korean editorial atmosphere with clean lines', zh: '线条干净的柔和韩系大片氛围' },
                { en: 'airy Korean-influenced visual sensibility', zh: '通透清爽的韩系视觉质感' }
              ]
            }
          },
          { value: 'dark_chic',   label: '暗系时髦风',     en: 'dark chic modern style',
            text: { en: 'dark chic style', zh: '暗系时髦风' },
            fullSentence: 'dark chic modern aesthetic with clean contrast', normalSentence: 'dark chic style', shortPhrase: 'dark chic', keyword: 'dark chic',
            synonyms: {
              safe: [
                { en: 'moody contemporary aesthetic with refined cool tones', zh: '沉郁的当代美学，精炼冷调' },
                { en: 'sleek dark editorial with confident minimalism', zh: '利落暗调大片，自信极简' }
              ],
              full: [
                { en: 'moody contemporary aesthetic with refined cool tones', zh: '沉郁的当代美学，精炼冷调' },
                { en: 'sleek dark editorial with confident minimalism', zh: '利落暗调大片，自信极简' },
                { en: 'sophisticated dark palette with sharp modern sensibility', zh: '考究的深色调，锋利的现代感' }
              ]
            }
          },
          { value: 'light_luxury',label: '轻奢精致风',     en: 'light luxury refined aesthetic',
            text: { en: 'light luxury style', zh: '轻奢精致风' },
            fullSentence: 'light luxury refined aesthetic with delicate attention to detail', normalSentence: 'light luxury style', shortPhrase: 'refined luxury', keyword: 'luxury',
            synonyms: {
              safe: [
                { en: 'understated luxury visual quality with precise detail rendering', zh: '低调奢华的视觉质感，细节精准呈现' },
                { en: 'quietly opulent aesthetic with refined material storytelling', zh: '静谧富足的美学，精炼的材质叙事' }
              ],
              full: [
                { en: 'understated luxury visual quality with precise detail rendering', zh: '低调奢华的视觉质感，细节精准呈现' },
                { en: 'quietly opulent aesthetic with refined material storytelling', zh: '静谧富足的美学，精炼的材质叙事' },
                { en: 'delicate high-end visual treatment with soft luxury atmosphere', zh: '精致高端的视觉处理，柔和奢品氛围' }
              ]
            }
          },
          { value: 'french',      label: '法式浪漫风',     en: 'French romantic style',
            text: { en: 'French romantic style', zh: '法式浪漫风' },
            fullSentence: 'French romantic aesthetic with effortless elegance', normalSentence: 'French romantic style', shortPhrase: 'French romantic', keyword: 'French style',
            synonyms: {
              safe: [
                { en: 'effortlessly Parisian aesthetic with understated romance', zh: '毫不费力的巴黎美学，含蓄浪漫' },
                { en: 'soft French feminine sensibility with natural ease', zh: '柔和的法式女性感知，自然随性' }
              ],
              full: [
                { en: 'effortlessly Parisian aesthetic with understated romance', zh: '毫不费力的巴黎美学，含蓄浪漫' },
                { en: 'soft French feminine sensibility with natural ease', zh: '柔和的法式女性感知，自然随性' },
                { en: 'gentle Parisian lifestyle atmosphere with relaxed refinement', zh: '轻松精致的巴黎生活氛围' }
              ]
            }
          },
          { value: 'streetwear',  label: '街头潮流风',     en: 'urban streetwear style',
            text: { en: 'street fashion style', zh: '街头潮流风' },
            fullSentence: 'urban streetwear style with bold visual energy', normalSentence: 'street fashion style', shortPhrase: 'street style', keyword: 'streetwear',
            synonyms: {
              safe: [
                { en: 'confident street culture aesthetic with graphic visual punch', zh: '自信的街头文化美学，强烈的视觉冲击力' },
                { en: 'urban fashion energy with bold contemporary attitude', zh: '都市时装能量，大胆当代态度' }
              ],
              full: [
                { en: 'confident street culture aesthetic with graphic visual punch', zh: '自信的街头文化美学，强烈的视觉冲击力' },
                { en: 'urban fashion energy with bold contemporary attitude', zh: '都市时装能量，大胆当代态度' },
                { en: 'dynamic streetwear visual language with expressive personality', zh: '充满动感的街头穿搭视觉语言，个性鲜明' }
              ]
            }
          },
          { value: 'vacation',    label: '度假慵懒风',     en: 'vacation resort relaxed style',
            text: { en: 'resort casual style', zh: '度假慵懒风' },
            fullSentence: 'vacation resort aesthetic with easy relaxed atmosphere', normalSentence: 'resort casual style', shortPhrase: 'resort casual', keyword: 'vacation',
            synonyms: {
              safe: [
                { en: 'breezy resort lifestyle aesthetic with unhurried warmth', zh: '清爽的度假生活美学，从容温暖' },
                { en: 'sun-drenched vacation mood with relaxed visual ease', zh: '阳光充沛的度假情绪，视觉轻松自在' }
              ],
              full: [
                { en: 'breezy resort lifestyle aesthetic with unhurried warmth', zh: '清爽的度假生活美学，从容温暖' },
                { en: 'sun-drenched vacation mood with relaxed visual ease', zh: '阳光充沛的度假情绪，视觉轻松自在' },
                { en: 'light holiday atmosphere with warm unhurried sensibility', zh: '轻盈的假日氛围，温暖不匆忙' }
              ]
            }
          },
          { value: 'new_chinese', label: '新中式东方风',   en: 'new Chinese contemporary oriental style',
            text: { en: 'new Chinese style', zh: '新中式东方风' },
            fullSentence: 'contemporary new Chinese aesthetic with refined oriental sensibility', normalSentence: 'new Chinese style', shortPhrase: 'new Chinese aesthetic', keyword: 'oriental',
            synonyms: {
              safe: [
                { en: 'modern Chinese cultural aesthetic with quiet poetic depth', zh: '现代中华文化美学，静谧诗意的深度' },
                { en: 'refined oriental visual language with contemporary restraint', zh: '精炼的东方视觉语言，当代克制之美' }
              ],
              full: [
                { en: 'modern Chinese cultural aesthetic with quiet poetic depth', zh: '现代中华文化美学，静谧诗意的深度' },
                { en: 'refined oriental visual language with contemporary restraint', zh: '精炼的东方视觉语言，当代克制之美' },
                { en: 'elegant new Chinese sensibility with understated cultural poetry', zh: '优雅的新中式感知，内敛的文化诗意' }
              ]
            }
          }
        ]
      },
      {
        id: 'photo_ratio',
        name: '画幅比例',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: '1:1',  label: '1:1 正方形',    en: '1:1 square format',
            text: { en: '1:1 square format', zh: '1:1 正方形' },
            shortPhrase: 'square 1:1 frame', keyword: '1:1' },
          { value: '3:4',  label: '3:4 竖图',      en: '3:4 portrait format',
            text: { en: '3:4 portrait format', zh: '3:4 竖图' },
            shortPhrase: 'portrait 3:4 frame', keyword: '3:4' },
          { value: '2:3',  label: '2:3 更细竖图',  en: '2:3 tall portrait format',
            text: { en: '2:3 tall portrait format', zh: '2:3 更细竖图' },
            shortPhrase: 'tall portrait 2:3', keyword: '2:3' },
          { value: '4:3',  label: '4:3 横图',      en: '4:3 landscape format',
            text: { en: '4:3 landscape format', zh: '4:3 横图' },
            shortPhrase: 'landscape 4:3 frame', keyword: '4:3' },
          { value: '9:16', label: '9:16 竖屏全屏', en: '9:16 vertical full-screen',
            text: { en: '9:16 vertical full-screen', zh: '9:16 竖屏全屏' },
            shortPhrase: 'vertical 9:16 frame', keyword: '9:16' },
          { value: '16:9', label: '16:9 横屏全屏', en: '16:9 widescreen format',
            text: { en: '16:9 widescreen format', zh: '16:9 横屏全屏' },
            shortPhrase: 'widescreen 16:9 frame', keyword: '16:9' }
        ]
      }
    ]
  },

  // ── M2 服饰主体 ─────────────────────────────
  {
    id: 'garment',
    name: '服饰主体',
    appliesTo: ['main','model','scene','detail'],
    fields: [
      {
        id: 'fabric_feel',
        name: '面料特性',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'soft_drape',   label: '柔软垂坠',   en: 'soft draping fabric that flows naturally against the body',
            text: { en: 'soft draped fabric', zh: '柔软垂坠' },
            fullSentence: 'soft draping fabric that flows naturally against the body', normalSentence: 'soft draped fabric', shortPhrase: 'soft draping', keyword: 'soft fabric',
            synonyms: {
              safe: [
                { en: 'gently flowing fabric with soft natural fall', zh: '轻柔流动、自然垂落的面料' },
                { en: 'fluid soft-draping fabric with graceful weight', zh: '柔软流畅、垂坠感优雅的面料' }
              ],
              full: [
                { en: 'silky-soft fabric with effortless natural movement', zh: '丝滑柔软、自然流动的面料' },
                { en: 'supple draped fabric that moves beautifully against the body', zh: '柔顺垂坠、贴身流美的面料' },
                { en: 'gently flowing fabric with soft natural fall', zh: '轻柔流动、自然垂落的面料' }
              ]
            }
          },
          { value: 'structured',   label: '硬挺塑形',   en: 'structured fabric that holds its shape when worn',
            text: { en: 'structured fabric', zh: '硬挺塑形' },
            fullSentence: 'structured fabric that maintains its form with crisp tailored lines', normalSentence: 'structured fabric', shortPhrase: 'structured', keyword: 'structured',
            synonyms: {
              safe: [
                { en: 'crisp structured fabric holding its tailored shape', zh: '挺括的结构面料，保持剪裁廓形' },
                { en: 'firm shape-holding fabric with precise tailored lines', zh: '硬挺塑形面料，剪裁线条精确' }
              ],
              full: [
                { en: 'stiffened fabric with architectural presence and clean edges', zh: '有建筑感的硬挺面料，边缘干净' },
                { en: 'body-holding structured fabric with refined garment form', zh: '保型的结构化面料，服装廓形精炼' },
                { en: 'crisp structured fabric holding its tailored shape', zh: '挺括的结构面料，保持剪裁廓形' }
              ]
            }
          },
          { value: 'lightweight',  label: '轻薄飘逸',   en: 'lightweight airy fabric with natural movement',
            text: { en: 'lightweight airy fabric', zh: '轻薄飘逸' },
            fullSentence: 'lightweight airy fabric with delicate natural movement and translucency', normalSentence: 'lightweight airy fabric', shortPhrase: 'lightweight airy', keyword: 'lightweight',
            synonyms: {
              safe: [
                { en: 'featherlight airy fabric with delicate movement', zh: '羽毛般轻盈的透气面料，带有精致动感' },
                { en: 'translucent delicate fabric with ethereal float', zh: '轻薄通透的面料，带有飘逸感' }
              ],
              full: [
                { en: 'gossamer-thin fabric with wispy natural flow', zh: '极薄如纱的面料，自然飘逸' },
                { en: 'breezy lightweight fabric floating softly in air', zh: '清爽轻薄的面料，在空气中柔和飘动' },
                { en: 'featherlight airy fabric with delicate movement', zh: '羽毛般轻盈的透气面料，带有精致动感' }
              ]
            }
          },
          { value: 'thick_matte',  label: '厚实保暖',   en: 'substantial matte fabric with warmth',
            text: { en: 'thick matte fabric', zh: '厚实保暖' },
            fullSentence: 'substantial matte fabric with visible weight and warmth', normalSentence: 'thick matte fabric', shortPhrase: 'thick matte', keyword: 'thick fabric',
            synonyms: {
              safe: [
                { en: 'substantial matte fabric with solid weighty presence', zh: '厚实的哑光面料，有分量感' },
                { en: 'dense warm fabric with rich matte surface texture', zh: '厚密温暖的面料，哑光表面质感丰富' }
              ],
              full: [
                { en: 'heavy matte fabric with comforting bodied quality', zh: '厚重哑光面料，有舒适的厚实感' },
                { en: 'solidly woven thick fabric with warm insulating quality', zh: '厚实编织面料，有温暖保暖感' },
                { en: 'substantial matte fabric with solid weighty presence', zh: '厚实的哑光面料，有分量感' }
              ]
            }
          },
          { value: 'stretch',      label: '弹性贴身',   en: 'stretchy fabric that conforms to the body',
            text: { en: 'stretch fabric', zh: '弹性贴身' },
            fullSentence: 'stretchy fabric that closely conforms to the body shape', normalSentence: 'stretch fabric', shortPhrase: 'stretch fit', keyword: 'stretch',
            synonyms: {
              safe: [
                { en: 'stretchy body-conforming fabric with comfortable fit', zh: '弹性贴身面料，穿着舒适合体' },
                { en: 'flexible stretch fabric hugging natural curves', zh: '弹性面料贴合自然曲线' }
              ],
              full: [
                { en: 'form-fitting elastic fabric that moves with the body', zh: '随身动作伸展的弹性修身面料' },
                { en: 'smooth-stretch material defining body contours cleanly', zh: '光滑弹性面料，干净勾勒体型轮廓' },
                { en: 'stretchy body-conforming fabric with comfortable fit', zh: '弹性贴身面料，穿着舒适合体' }
              ]
            }
          },
          { value: 'coarse_natural',label: '粗粝自然',  en: 'natural coarse-textured fabric like linen or raw cotton',
            text: { en: 'natural textured fabric', zh: '粗粝自然' },
            fullSentence: 'naturally textured fabric with organic coarse surface quality', normalSentence: 'natural textured fabric', shortPhrase: 'natural texture', keyword: 'linen texture',
            synonyms: {
              safe: [
                { en: 'rough-textured natural fabric with organic grain', zh: '有机质感的粗粝天然面料' },
                { en: 'raw-textured linen-like fabric with earthy surface quality', zh: '粗糙如亚麻的天然面料，大地气质表面' }
              ],
              full: [
                { en: 'unrefined natural fabric with handcraft surface irregularity', zh: '未经精炼的天然面料，表面有手工不规则感' },
                { en: 'honest coarse-grain fabric with natural material authenticity', zh: '质朴粗粒的面料，体现天然材质的真实感' },
                { en: 'rough-textured natural fabric with organic grain', zh: '有机质感的粗粝天然面料' }
              ]
            }
          }
        ]
      },
      {
        id: 'silhouette',
        name: '穿着廓形',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'oversize',  label: 'Oversize宽松', en: 'oversized relaxed silhouette with dropped shoulders',
            text: { en: 'oversized fit', zh: 'Oversize宽松' },
            fullSentence: 'oversized relaxed silhouette with dropped shoulders and generous volume', normalSentence: 'oversized fit', shortPhrase: 'oversized silhouette', keyword: 'oversized',
            synonyms: {
              safe: [
                { en: 'loosely oversized silhouette with relaxed generous volume', zh: '宽松的Oversize廓形，慷慨的分量感' },
                { en: 'broadly relaxed oversized cut with casual ease', zh: '宽松随意的Oversize剪裁，休闲自在' }
              ],
              full: [
                { en: 'voluminous boxy silhouette with intentional excess', zh: '宽大方正的廓形，刻意的宽裕感' },
                { en: 'amply loose-fitting silhouette with street-inspired ease', zh: '宽松有余的廓形，带有街头感的随性' },
                { en: 'loosely oversized silhouette with relaxed generous volume', zh: '宽松的Oversize廓形，慷慨的分量感' }
              ]
            }
          },
          { value: 'fitted',    label: '修身合体',     en: 'fitted silhouette that follows body contours',
            text: { en: 'fitted cut', zh: '修身合体' },
            fullSentence: 'fitted silhouette that closely follows natural body contours', normalSentence: 'fitted cut', shortPhrase: 'fitted', keyword: 'fitted',
            synonyms: {
              safe: [
                { en: 'closely-fitted silhouette tracing natural body lines', zh: '贴合自然体线的修身廓形' },
                { en: 'precision-fitted cut that defines the figure cleanly', zh: '精准贴合的剪裁，干净勾勒体型' }
              ],
              full: [
                { en: 'slim body-skimming silhouette with tailored precision', zh: '修身贴体的廓形，裁剪精准' },
                { en: 'streamlined contour-following cut with clean lines', zh: '流线型贴体剪裁，线条干净' },
                { en: 'closely-fitted silhouette tracing natural body lines', zh: '贴合自然体线的修身廓形' }
              ]
            }
          },
          { value: 'straight_h',label: '直筒H型',     en: 'straight H-line silhouette with clean vertical lines',
            text: { en: 'straight H silhouette', zh: '直筒H型' },
            fullSentence: 'clean straight H-line silhouette with even proportions', normalSentence: 'straight H silhouette', shortPhrase: 'straight cut', keyword: 'straight',
            synonyms: {
              safe: [
                { en: 'clean straight-line H silhouette with even vertical balance', zh: '干净的直线H型廓形，垂直均衡' },
                { en: 'upright straight-cut with consistent proportions throughout', zh: '挺直剪裁，上下比例均一' }
              ],
              full: [
                { en: 'column-like H-line silhouette with structured vertical presence', zh: '柱形H线廓形，有结构感的垂直气质' },
                { en: 'evenly proportioned straight silhouette with grounded stability', zh: '比例均衡的直筒廓形，稳重大气' },
                { en: 'clean straight-line H silhouette with even vertical balance', zh: '干净的直线H型廓形，垂直均衡' }
              ]
            }
          },
          { value: 'a_line',    label: 'A字廓形',     en: 'A-line silhouette narrow at top and wide at hem',
            text: { en: 'A-line silhouette', zh: 'A字廓形' },
            fullSentence: 'A-line silhouette narrow at shoulders and flaring gracefully at hem', normalSentence: 'A-line silhouette', shortPhrase: 'A-line', keyword: 'A-line',
            synonyms: {
              safe: [
                { en: 'gracefully flaring A-line from fitted top to full hem', zh: '从合身上部到饱满下摆优雅展开的A字廓形' },
                { en: 'flowing A-line silhouette widening gently from waist', zh: '从腰部柔和展开的流动A字廓形' }
              ],
              full: [
                { en: 'gently-flared A-shape skimming the hips and opening at hem', zh: '轻盈展开的A字形，贴合臀部后在下摆展开' },
                { en: 'feminine A-line with soft flare and graceful proportion', zh: '女性感的A字线，柔和展开，比例优美' },
                { en: 'gracefully flaring A-line from fitted top to full hem', zh: '从合身上部到饱满下摆优雅展开的A字廓形' }
              ]
            }
          },
          { value: 'waisted',   label: '收腰显形',     en: 'waisted silhouette that emphasizes the waistline',
            text: { en: 'waisted cut', zh: '收腰显形' },
            fullSentence: 'waisted silhouette with defined waist that emphasizes natural curves', normalSentence: 'waisted cut', shortPhrase: 'waisted', keyword: 'waisted',
            synonyms: {
              safe: [
                { en: 'defined-waist silhouette emphasizing natural curves', zh: '腰线明显的廓形，强调自然曲线' },
                { en: 'nipped-in waist design creating an elegant hourglass effect', zh: '收腰设计，营造优雅沙漏效果' }
              ],
              full: [
                { en: 'cinched waist silhouette highlighting feminine contours', zh: '收腰廓形，突显女性曲线' },
                { en: 'belted or gathered waist that flatters the figure naturally', zh: '腰部束带或收拢，自然展现体型' },
                { en: 'defined-waist silhouette emphasizing natural curves', zh: '腰线明显的廓形，强调自然曲线' }
              ]
            }
          }
        ]
      },
      {
        id: 'garment_length',
        name: '穿着长度',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'crop',   label: '超短款',    en: 'cropped length ending at the waist',
            text: { en: 'cropped length ending at the waist', zh: '超短款' } },
          { value: 'mid',    label: '常规中长款', en: 'regular mid-length ending at hips',
            text: { en: 'regular mid-length ending at hips', zh: '常规中长款' } },
          { value: 'long',   label: '超大腿长款', en: 'long length past hips toward thigh',
            text: { en: 'long length past hips toward thigh', zh: '超大腿长款' } },
          { value: 'maxi',   label: '超长款',    en: 'maxi length reaching ankles',
            text: { en: 'maxi length reaching ankles', zh: '超长款' } },
          { value: 'ankle',  label: '超踝长款',   en: 'ankle-grazing length',
            text: { en: 'ankle-grazing length', zh: '超踝长款' } }
        ]
      },
      {
        id: 'garment_notes',
        name: '核心卖点补充',
        type: 'input',
        appliesTo: ['main','model','scene','detail'],
        placeholder: '填入AI识别不到的核心卖点，如：珍珠贝壳纽扣、隐藏双开袖、后背镂空设计等'
      }
    ]
  },

  // ── M3 造型模块 ────────────────────────────
  {
    id: 'posing',
    name: '造型',
    appliesTo: ['model','scene'],
    fields: [
      {
        id: 'pose_stance',
        name: '站姿/动作',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'natural_front',  label: '自然站立正面', en: 'model standing naturally facing camera',
            text: { en: 'natural front-facing stance', zh: '自然站立正面' },
            fullSentence: 'model standing naturally upright facing the camera, relaxed and composed', normalSentence: 'natural front-facing stance', shortPhrase: 'standing naturally', keyword: 'natural stance' },
          { value: 'natural_3q',     label: '自然站立3/4侧面', en: 'model standing at a natural 3/4 angle',
            text: { en: '3/4 angle stance', zh: '自然站立3/4侧面' },
            fullSentence: 'model standing at a natural 3/4 angle with subtle body turn', normalSentence: '3/4 angle stance', shortPhrase: '3/4 angle', keyword: '3/4 pose' },
          { value: 'one_hand_pocket',label: '单手插袖筒', en: 'one hand casually in pocket or sleeve',
            text: { en: 'hand in pocket', zh: '单手插袖筒' },
            fullSentence: 'one hand casually resting in pocket, relaxed and effortless', normalSentence: 'hand in pocket', shortPhrase: 'hand in pocket', keyword: 'casual pose' },
          { value: 'walking',        label: '行走动态', en: 'model caught mid-stride walking',
            text: { en: 'walking pose', zh: '行走动态' },
            fullSentence: 'model captured mid-stride in a natural walking movement', normalSentence: 'walking pose', shortPhrase: 'walking motion', keyword: 'walking',
            synonyms: {
              safe: [
                { en: 'model in natural mid-walk movement with effortless stride', zh: '模特自然步行中，步态轻松流畅' },
                { en: 'genuine walking moment captured mid-step', zh: '真实捕捉的步行瞬间' }
              ],
              full: [
                { en: 'model in natural mid-walk movement with effortless stride', zh: '模特自然步行中，步态轻松流畅' },
                { en: 'genuine walking moment captured mid-step', zh: '真实捕捉的步行瞬间' },
                { en: 'candid walking pose with natural momentum', zh: '随性的行走姿态，带有自然动感' }
              ]
            }
          },
          { value: 'sitting_casual', label: '坐姿放松', en: 'model sitting in a relaxed casual pose',
            text: { en: 'seated casual pose', zh: '坐姿放松' },
            fullSentence: 'model sitting in a relaxed unstudied pose', normalSentence: 'seated casual pose', shortPhrase: 'sitting relaxed', keyword: 'seated' },
          { value: 'leaning',        label: '倚靠背景/道具', en: 'model leaning against a surface or prop',
            text: { en: 'leaning pose', zh: '倚靠背景/道具' },
            fullSentence: 'model gently leaning against a surface, relaxed and effortless', normalSentence: 'leaning pose', shortPhrase: 'leaning', keyword: 'leaning' },
          { value: 'turning',        label: '回眸/转身瞬间', en: 'model turning or glancing back',
            text: { en: 'turning pose', zh: '回眸/转身瞬间' },
            fullSentence: 'model caught in a natural turning moment, mid-movement', normalSentence: 'turning pose', shortPhrase: 'turning', keyword: 'turning',
            synonyms: {
              safe: [
                { en: 'model mid-turn with natural glance back', zh: '模特转身，自然回眸' },
                { en: 'genuine turning moment with easy natural movement', zh: '真实的转身瞬间，动作自然轻松' }
              ],
              full: [
                { en: 'model mid-turn with natural glance back', zh: '模特转身，自然回眸' },
                { en: 'genuine turning moment with easy natural movement', zh: '真实的转身瞬间，动作自然轻松' },
                { en: 'candid over-shoulder turn caught in motion', zh: '动态捕捉的回眸转身' }
              ]
            }
          },
          { value: 'arms_crossed',   label: '双手交叉胸前', en: 'arms crossed naturally at chest level',
            text: { en: 'arms crossed', zh: '双手交叉胸前' },
            fullSentence: 'arms crossed naturally at chest, confident and composed', normalSentence: 'arms crossed', shortPhrase: 'arms crossed', keyword: 'arms crossed' }
        ]
      },
      {
        id: 'hand_action',
        name: '手部动作',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'natural_down',  label: '自然垂放放松', en: 'hands resting naturally at sides',
            text: { en: 'hands at sides', zh: '自然垂放放松' },
            fullSentence: 'hands resting naturally at sides, relaxed and unstudied', normalSentence: 'hands at sides', shortPhrase: 'natural hands', keyword: 'natural hands' },
          { value: 'pocket',        label: '单手插袖',     en: 'one hand in pocket',
            text: { en: 'hand in pocket', zh: '单手插袖' },
            fullSentence: 'one hand casually in pocket', normalSentence: 'hand in pocket', shortPhrase: 'pocket', keyword: 'pocket' },
          { value: 'holding_coffee',label: '拿着咖啡杯',   en: 'holding a coffee cup',
            text: { en: 'holding coffee', zh: '拿着咖啡杯' },
            fullSentence: 'holding a warm coffee cup, natural and unstaged', normalSentence: 'holding coffee', shortPhrase: 'holding coffee', keyword: 'coffee cup' },
          { value: 'holding_book',  label: '拿着书本/手账', en: 'holding a book or journal',
            text: { en: 'holding book', zh: '拿着书本/手账' },
            fullSentence: 'holding a book or journal naturally', normalSentence: 'holding book', shortPhrase: 'holding book', keyword: 'book' },
          { value: 'touch_hem',     label: '轻触衣面/袖口', en: 'gently touching the hem or cuff',
            text: { en: 'touching hem', zh: '轻触衣面/袖口' },
            fullSentence: 'one hand lightly touching the fabric hem or cuff, drawing attention to details', normalSentence: 'touching hem', shortPhrase: 'touching hem', keyword: 'touching fabric' },
          { value: 'adjust_hair',   label: '整理头发下',    en: 'casually adjusting hair',
            text: { en: 'adjusting hair', zh: '整理头发下' },
            fullSentence: 'hand casually pushing hair back, natural and effortless', normalSentence: 'adjusting hair', shortPhrase: 'adjusting hair', keyword: 'hair gesture' },
          { value: 'light_bag',     label: '单手提轻包',    en: 'carrying a small bag in one hand',
            text: { en: 'holding bag', zh: '单手提轻包' },
            fullSentence: 'carrying a small bag in one hand, clean and purposeful', normalSentence: 'holding bag', shortPhrase: 'bag in hand', keyword: 'bag' }
        ]
      },
      {
        id: 'head_expression',
        name: '头部与表情',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'natural_gaze',   label: '自然平视直视', en: 'model looking directly at camera with natural composure',
            text: { en: 'direct natural gaze', zh: '自然平视直视' },
            fullSentence: 'model looking directly at the camera with calm natural composure', normalSentence: 'direct natural gaze', shortPhrase: 'direct gaze', keyword: 'direct gaze',
            synonyms: {
              safe: [
                { en: 'looking directly at camera with relaxed openness', zh: '直视镜头，神情轻松开放' },
                { en: 'calm forward gaze with natural presence', zh: '平静向前的视线，自然存在感' }
              ],
              full: [
                { en: 'looking directly at camera with relaxed openness', zh: '直视镜头，神情轻松开放' },
                { en: 'calm forward gaze with natural presence', zh: '平静向前的视线，自然存在感' },
                { en: 'steady natural eye contact with the lens', zh: '与镜头稳定自然的眼神接触' }
              ]
            }
          },
          { value: 'slight_down',    label: '微微低头',     en: 'head slightly tilted downward',
            text: { en: 'subtle downward tilt', zh: '微微低头' },
            fullSentence: 'head very slightly tilted downward with a contemplative quality', normalSentence: 'subtle downward tilt', shortPhrase: 'slightly downward', keyword: 'downward tilt' },
          { value: 'side_far',       label: '侧脸看向远处', en: 'face turned to the side gazing into distance',
            text: { en: 'side gaze into distance', zh: '侧脸看向远处' },
            fullSentence: 'face turned slightly to the side, gaze drifting into the distance', normalSentence: 'side gaze into distance', shortPhrase: 'looking aside', keyword: 'side gaze',
            synonyms: {
              safe: [
                { en: 'gentle side profile with gaze lost in distance', zh: '柔和的侧脸，目光迷失在远处' },
                { en: 'face turned away with thoughtful faraway look', zh: '侧脸望向远方，若有所思' }
              ],
              full: [
                { en: 'gentle side profile with gaze lost in distance', zh: '柔和的侧脸，目光迷失在远处' },
                { en: 'face turned away with thoughtful faraway look', zh: '侧脸望向远方，若有所思' },
                { en: 'quiet side turn with contemplative distant gaze', zh: '安静的侧脸，目光深远沉思' }
              ]
            }
          },
          { value: 'soft_smile',     label: '自然微笑',     en: 'natural gentle smile',
            text: { en: 'soft natural smile', zh: '自然微笑' },
            fullSentence: 'natural gentle smile, warm and approachable', normalSentence: 'soft natural smile', shortPhrase: 'gentle smile', keyword: 'smiling',
            synonyms: {
              safe: [
                { en: 'warm subtle smile with natural ease', zh: '温暖细腻的微笑，自然随性' },
                { en: 'quiet natural smile with a sense of comfort', zh: '安静自然的微笑，带有舒适感' }
              ],
              full: [
                { en: 'warm subtle smile with natural ease', zh: '温暖细腻的微笑，自然随性' },
                { en: 'quiet natural smile with a sense of comfort', zh: '安静自然的微笑，带有舒适感' },
                { en: 'soft approachable expression with gentle warmth', zh: '柔和亲切的表情，带有温柔温暖' }
              ]
            }
          },
          { value: 'neutral',        label: '表情淡然中性', en: 'neutral composed expression',
            text: { en: 'neutral expression', zh: '表情淡然中性' },
            fullSentence: 'neutral composed expression with understated presence', normalSentence: 'neutral expression', shortPhrase: 'neutral', keyword: 'neutral' },
          { value: 'back_facing',    label: '背对/完全看背', en: 'model facing away from camera',
            text: { en: 'back to camera', zh: '背对/完全看背' },
            fullSentence: 'model facing completely away from camera, showing back', normalSentence: 'back to camera', shortPhrase: 'back facing', keyword: 'back' },
          { value: 'low_head_props', label: '低头/用手中道具', en: 'looking down at something in hands',
            text: { en: 'looking down', zh: '低头/用手中道具' },
            fullSentence: 'head gently bowed looking at something held in hands', normalSentence: 'looking down', shortPhrase: 'looking down', keyword: 'looking down' }
        ]
      },
      {
        id: 'overall_vibe',
        name: '整体姿态感',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'natural_effortless', label: '自然放松不刻意', en: 'natural effortless unstaged presence',
            text: { en: 'effortless natural vibe', zh: '自然放松不刻意' },
            fullSentence: 'natural effortless presence, genuinely candid and unstudied', normalSentence: 'effortless natural vibe', shortPhrase: 'effortless natural', keyword: 'natural',
            synonyms: {
              safe: [
                { en: 'authentically unstudied presence with genuine ease', zh: '真实不刻意的姿态，透出真实的从容' },
                { en: 'quietly natural body language without affectation', zh: '安静自然的肢体语言，没有造作' }
              ],
              full: [
                { en: 'authentically unstudied presence with genuine ease', zh: '真实不刻意的姿态，透出真实的从容' },
                { en: 'quietly natural body language without affectation', zh: '安静自然的肢体语言，没有造作' },
                { en: 'relaxed and unposed natural stillness', zh: '放松自然的宁静感，不摆姿势' }
              ]
            }
          },
          { value: 'confident',       label: '自信从容',         en: 'confident composed presence',
            text: { en: 'confident presence', zh: '自信从容' },
            fullSentence: 'confident composed body language with quiet self-assurance', normalSentence: 'confident presence', shortPhrase: 'confident', keyword: 'confident',
            synonyms: {
              safe: [
                { en: 'quietly self-assured and grounded presence', zh: '内敛自信、踏实稳定的气场' },
                { en: 'composed confident energy with natural authority', zh: '从容自信的能量，带有自然的气场' }
              ],
              full: [
                { en: 'quietly self-assured and grounded presence', zh: '内敛自信、踏实稳定的气场' },
                { en: 'composed confident energy with natural authority', zh: '从容自信的能量，带有自然的气场' },
                { en: 'assured easy confidence', zh: '笃定轻松的自信感' }
              ]
            }
          },
          { value: 'dreamy',          label: '浪漫飘逸',         en: 'dreamy romantic effortless presence',
            text: { en: 'dreamy romantic vibe', zh: '浪漫飘逸' },
            fullSentence: 'dreamy romantic quality with effortless ethereal grace', normalSentence: 'dreamy romantic vibe', shortPhrase: 'dreamy', keyword: 'dreamy',
            synonyms: {
              safe: [
                { en: 'softly ethereal presence with delicate romantic quality', zh: '柔和缥缈的气质，精致浪漫' },
                { en: 'gentle dreamlike atmosphere with floating effortless grace', zh: '温柔梦幻的氛围，飘逸轻盈的优雅' }
              ],
              full: [
                { en: 'softly ethereal presence with delicate romantic quality', zh: '柔和缥缈的气质，精致浪漫' },
                { en: 'gentle dreamlike atmosphere with floating effortless grace', zh: '温柔梦幻的氛围，飘逸轻盈的优雅' },
                { en: 'quietly romantic sensibility with airy delicate presence', zh: '静谧浪漫的感知，轻盈精致的气质' }
              ]
            }
          },
          { value: 'elegant',         label: '轻盈优雅',         en: 'light elegant feminine grace',
            text: { en: 'elegant presence', zh: '轻盈优雅' },
            fullSentence: 'light elegant feminine presence with refined graceful quality', normalSentence: 'elegant presence', shortPhrase: 'elegant', keyword: 'elegant' },
          { value: 'model_pose',      label: '标准模特站姿',     en: 'standard professional model pose',
            text: { en: 'professional model pose', zh: '标准模特站姿' },
            fullSentence: 'standard professional model stance, clean and presentation-ready', normalSentence: 'professional model pose', shortPhrase: 'model pose', keyword: 'model pose' },
          { value: 'candid_scene',    label: '似乎真实生活瞬间被捕捉', en: 'candid real-life moment naturally captured',
            text: { en: 'candid lifestyle moment', zh: '似乎真实生活瞬间被捕捉' },
            fullSentence: 'genuine real-life moment naturally captured without staging', normalSentence: 'candid lifestyle moment', shortPhrase: 'candid moment', keyword: 'candid',
            synonyms: {
              safe: [
                { en: 'authentically candid lifestyle moment with unstudied reality', zh: '真实随性的生活瞬间，毫不刻意' },
                { en: 'genuine unposed slice of everyday life', zh: '真实不摆拍的日常生活片段' }
              ],
              full: [
                { en: 'authentically candid lifestyle moment with unstudied reality', zh: '真实随性的生活瞬间，毫不刻意' },
                { en: 'genuine unposed slice of everyday life', zh: '真实不摆拍的日常生活片段' },
                { en: 'natural real-world moment captured without arrangement', zh: '自然捕捉的真实世界瞬间，无刻意安排' }
              ]
            }
          }
        ]
      },
      {
        id: 'garment_state',
        name: '服装穿着状态',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'flat_neat',     label: '服装平整无褶皱', en: 'garment lying or worn smooth and wrinkle-free',
            text: { en: 'smooth wrinkle-free', zh: '服装平整无褶皱' },
            fullSentence: 'garment smooth and wrinkle-free, clean product presentation', normalSentence: 'smooth wrinkle-free', shortPhrase: 'wrinkle-free', keyword: 'smooth' },
          { value: 'natural_fall',  label: '自然垂落轻微动感', en: 'fabric falling naturally with gentle movement',
            text: { en: 'natural drape', zh: '自然垂落轻微动感' },
            fullSentence: 'fabric falling naturally with gentle subtle movement showing drape quality', normalSentence: 'natural drape', shortPhrase: 'natural drape', keyword: 'natural drape',
            synonyms: {
              safe: [
                { en: 'fabric draping naturally with delicate gentle movement', zh: '面料自然悬垂，带有轻柔动感' },
                { en: 'quietly natural fabric fall with authentic drape quality', zh: '安静自然的面料垂落，真实的垂坠质感' }
              ],
              full: [
                { en: 'fabric draping naturally with delicate gentle movement', zh: '面料自然悬垂，带有轻柔动感' },
                { en: 'quietly natural fabric fall with authentic drape quality', zh: '安静自然的面料垂落，真实的垂坠质感' }
              ]
            }
          },
          { value: 'motion_wrinkle',label: '运动自然产生褶皱', en: 'natural motion wrinkles during activity',
            text: { en: 'motion wrinkles', zh: '运动自然产生褶皱' },
            fullSentence: 'natural motion-created wrinkles from movement, authentic and lived-in', normalSentence: 'motion wrinkles', shortPhrase: 'natural wrinkles', keyword: 'natural' },
          { value: 'waist_gather',  label: '腰部自然收拢放松', en: 'fabric naturally gathering at waist',
            text: { en: 'waist gathered', zh: '腰部自然收拢放松' },
            fullSentence: 'fabric naturally gathering at the waist highlighting curves', normalSentence: 'waist gathered', shortPhrase: 'waist gather', keyword: 'waist' }
        ]
      }
    ]
  },

  // ── M4 环境设置 ──────────────────────────
  {
    id: 'environment',
    name: '环境设置',
    appliesTo: ['main','model','detail'],
    fields: [
      {
        id: 'bg_type',
        name: '背景类型',
        type: 'radio',
        appliesTo: ['main','model','detail'],
        options: [
          { value: 'pure_color',   label: '纯色无缝背景', en: 'seamless solid color background',
            text: { en: 'solid color background', zh: '纯色无缝背景' },
            fullSentence: 'clean seamless solid color background', normalSentence: 'solid color background', shortPhrase: 'solid background', keyword: 'solid background' },
          { value: 'gradient',     label: '渐变背景',     en: 'smooth gradient background',
            text: { en: 'gradient background', zh: '渐变背景' },
            fullSentence: 'smooth gradient background with subtle depth', normalSentence: 'gradient background', shortPhrase: 'gradient', keyword: 'gradient' },
          { value: 'texture',      label: '材质纹理背景', en: 'textured background surface',
            text: { en: 'textured background', zh: '材质纹理背景' },
            fullSentence: 'textured background surface with natural material quality', normalSentence: 'textured background', shortPhrase: 'textured background', keyword: 'textured',
            synonyms: {
              safe: [
                { en: 'natural material texture background with organic surface quality', zh: '天然材质纹理背景，有机质感表面' },
                { en: 'tactile background texture with authentic material feel', zh: '有触感的背景纹理，真实材质感受' }
              ],
              full: [
                { en: 'natural material texture background with organic surface quality', zh: '天然材质纹理背景，有机质感表面' },
                { en: 'tactile background texture with authentic material feel', zh: '有触感的背景纹理，真实材质感受' }
              ]
            }
          },
          { value: 'blurred_scene',label: '虚化场景背景', en: 'softly blurred real scene in background',
            text: { en: 'blurred scene background', zh: '虚化场景背景' },
            fullSentence: 'softly blurred real scene in background, subject prominent', normalSentence: 'blurred scene background', shortPhrase: 'blurred background', keyword: 'bokeh' },
          { value: 'real_indoor',  label: '真实室内场景', en: 'real indoor environment',
            text: { en: 'real indoor scene', zh: '真实室内场景' },
            fullSentence: 'authentic real indoor environment as background', normalSentence: 'real indoor scene', shortPhrase: 'indoor scene', keyword: 'indoor' },
          { value: 'real_outdoor', label: '户外自然场景', en: 'real outdoor natural environment',
            text: { en: 'outdoor natural setting', zh: '户外自然场景' },
            fullSentence: 'real outdoor natural environment with organic atmosphere', normalSentence: 'outdoor natural setting', shortPhrase: 'outdoor setting', keyword: 'outdoor' },
          { value: 'minimal_arch', label: '极简建筑空间', en: 'minimal architectural space',
            text: { en: 'minimal architectural setting', zh: '极简建筑空间' },
            fullSentence: 'minimal architectural space with clean geometric lines', normalSentence: 'minimal architectural setting', shortPhrase: 'minimal architecture', keyword: 'minimal space',
            synonyms: {
              safe: [
                { en: 'clean architectural space with geometric restraint', zh: '干净的建筑空间，几何克制感' },
                { en: 'minimal built environment with precise spatial quality', zh: '极简的建筑环境，精确的空间质感' }
              ],
              full: [
                { en: 'clean architectural space with geometric restraint', zh: '干净的建筑空间，几何克制感' },
                { en: 'minimal built environment with precise spatial quality', zh: '极简的建筑环境，精确的空间质感' },
                { en: 'spare architectural setting with considered spatial composition', zh: '简约的建筑背景，经过深思的空间构图' }
              ]
            }
          }
        ]
      },
      {
        id: 'bg_color',
        name: '背景颜色',
        type: 'radio',
        appliesTo: ['main','model','detail'],
        options: [
          { value: 'pure_white',  label: '纯白',        en: 'pure white background',
            text: { en: 'a pure white seamless background', zh: '纯白' },
            normalSentence: 'a pure white seamless background', shortPhrase: 'pure white background', keyword: 'white background' },
          { value: 'off_white',   label: '米白/象牙白', en: 'off-white or ivory background',
            text: { en: 'a soft off-white ivory background', zh: '米白/象牙白' },
            normalSentence: 'a soft off-white ivory background', shortPhrase: 'ivory background', keyword: 'ivory',
            synonyms: {
              safe: [
                { en: 'a warm cream-toned ivory background', zh: '温暖奶油色的象牙白背景' },
                { en: 'a gentle warm off-white background', zh: '柔和温暖的米白色背景' }
              ],
              full: [
                { en: 'a warm cream-toned ivory background', zh: '温暖奶油色的象牙白背景' },
                { en: 'a gentle warm off-white background', zh: '柔和温暖的米白色背景' }
              ]
            }
          },
          { value: 'light_grey',  label: '浅灰',        en: 'light grey background',
            text: { en: 'a clean light grey background', zh: '浅灰' },
            normalSentence: 'a clean light grey background', shortPhrase: 'light grey background', keyword: 'grey' },
          { value: 'warm_taupe',  label: '莫兰迪色系',  en: 'warm muted Morandi tones background',
            text: { en: 'a warm muted Morandi-toned background', zh: '莫兰迪色系' },
            normalSentence: 'a warm muted Morandi-toned background', shortPhrase: 'Morandi tones', keyword: 'warm neutral',
            synonyms: {
              safe: [
                { en: 'softly desaturated warm neutral background in Morandi palette', zh: '柔和低饱和的莫兰迪暖中性背景' },
                { en: 'understated warm earthy Morandi-toned backdrop', zh: '低调温润的莫兰迪大地色背景' }
              ],
              full: [
                { en: 'softly desaturated warm neutral background in Morandi palette', zh: '柔和低饱和的莫兰迪暖中性背景' },
                { en: 'understated warm earthy Morandi-toned backdrop', zh: '低调温润的莫兰迪大地色背景' }
              ]
            }
          },
          { value: 'dark_bg',     label: '深色背景',    en: 'deep dark background',
            text: { en: 'a deep dark background with quiet sophistication', zh: '深色背景' },
            normalSentence: 'a deep dark background with quiet sophistication', shortPhrase: 'dark background', keyword: 'dark' },
          { value: 'contrasting', label: '与服装对比色', en: 'contrasting color background to garment',
            text: { en: 'a background in a contrasting color to the garment for visual pop', zh: '与服装对比色' },
            normalSentence: 'a background in a contrasting color to the garment for visual pop', shortPhrase: 'contrasting background', keyword: 'contrasting' }
        ]
      },
      {
        id: 'props',
        name: '道具选择',
        type: 'checkbox',
        appliesTo: ['main','model','detail'],
        options: [
          { value: 'none',          label: '无道具',       en: 'no props, clean setting' },
          { value: 'flowers',       label: '干花/植物',    en: 'dried flowers or plants' },
          { value: 'wooden_objects',label: '木质小物',     en: 'small wooden objects' },
          { value: 'stone',         label: '石器/大理石',  en: 'stone or marble objects' },
          { value: 'coffee_cup',    label: '拿着咖啡杯',   en: 'holding a coffee cup' },
          { value: 'book',          label: '拿着书本/手账', en: 'holding a book or journal' },
          { value: 'scene_fixed',   label: '场景固定道具', en: 'fixed scene props like chairs or tables' }
        ]
      }
    ]
  },

  // ── M5 打光模块 ────────────────────────────
  {
    id: 'lighting',
    name: '打光',
    appliesTo: ['main','model','scene','detail'],
    fields: [
      {
        id: 'light_source',
        name: '光线来源',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'top_light',     label: '顶光',       en: 'overhead top light',
            text: { en: 'top lighting', zh: '顶光' },
            fullSentence: 'soft overhead top light with even illumination', normalSentence: 'top lighting', shortPhrase: 'top lighting', keyword: 'top light' },
          { value: 'front_flat',    label: '正面平光',   en: 'flat front lighting with accurate color',
            text: { en: 'flat front light', zh: '正面平光' },
            fullSentence: 'flat even front lighting for accurate color rendering', normalSentence: 'flat front light', shortPhrase: 'flat light', keyword: 'flat light' },
          { value: 'side_45',       label: '45°斜侧光', en: '45 degree angled side light with soft shadows',
            text: { en: '45 degree side light', zh: '45°斜侧光' },
            fullSentence: 'soft 45-degree angled light creating gentle dimensional shadows', normalSentence: '45 degree side light', shortPhrase: '45 degree light', keyword: 'angled light',
            synonyms: {
              safe: [
                { en: 'gentle diagonal light at 45 degrees with soft sculptural shadows', zh: '45度柔和斜光，带有温柔塑形阴影' },
                { en: 'warm 45-degree angle light with pleasant dimensional depth', zh: '温暖的45度斜光，带有怡人的立体深度' }
              ],
              full: [
                { en: 'gentle diagonal light at 45 degrees with soft sculptural shadows', zh: '45度柔和斜光，带有温柔塑形阴影' },
                { en: 'warm 45-degree angle light with pleasant dimensional depth', zh: '温暖的45度斜光，带有怡人的立体深度' },
                { en: 'soft angled illumination creating natural form-revealing shadows', zh: '柔和斜角光线，形成自然的塑形阴影' }
              ]
            }
          },
          { value: 'window_natural',label: '自然窗光',   en: 'soft natural window light',
            text: { en: 'natural window light', zh: '自然窗光' },
            fullSentence: 'soft natural window light with gentle diffused quality', normalSentence: 'natural window light', shortPhrase: 'window light', keyword: 'natural light',
            synonyms: {
              safe: [
                { en: 'gentle daylight streaming softly through a window', zh: '柔和日光透过窗户轻柔流淌' },
                { en: 'quiet natural light diffused through a window', zh: '安静的自然光透过窗户漫射' }
              ],
              full: [
                { en: 'gentle daylight streaming softly through a window', zh: '柔和日光透过窗户轻柔流淌' },
                { en: 'quiet natural light diffused through a window', zh: '安静的自然光透过窗户漫射' },
                { en: 'airy natural window illumination with soft shadows', zh: '通透的自然窗光，带有柔和阴影' },
                { en: 'delicate window light with even warm quality', zh: '精致的窗光，均匀温暖' }
              ]
            }
          },
          { value: 'rim_back',      label: '逆/轮廓光',  en: 'rim or back light from behind creating outline',
            text: { en: 'rim back light', zh: '逆/轮廓光' },
            fullSentence: 'rim light from behind creating a glowing outline contour', normalSentence: 'rim back light', shortPhrase: 'rim light', keyword: 'rim light',
            synonyms: {
              safe: [
                { en: 'gentle backlight creating a luminous halo outline', zh: '柔和背光，营造发光光晕轮廓' },
                { en: 'soft back-rim light separating subject from background with glow', zh: '柔和背侧光，以光晕将主体与背景分离' }
              ],
              full: [
                { en: 'gentle backlight creating a luminous halo outline', zh: '柔和背光，营造发光光晕轮廓' },
                { en: 'soft back-rim light separating subject from background with glow', zh: '柔和背侧光，以光晕将主体与背景分离' }
              ]
            }
          }
        ]
      },
      {
        id: 'light_source_scene',
        name: '光线来源（场景特用）',
        type: 'radio',
        appliesTo: ['scene'],
        options: [
          { value: 'golden_hour',   label: '黄金时段光感', en: 'warm golden hour light at sunrise or sunset',
            text: { en: 'golden hour light', zh: '黄金时段光感' },
            fullSentence: 'warm golden hour light with dream-like amber tones', normalSentence: 'golden hour light', shortPhrase: 'golden light', keyword: 'golden hour',
            synonyms: {
              safe: [
                { en: 'rich warm sunset amber light with soft golden atmosphere', zh: '丰富温暖的日落琥珀光，柔和金色氛围' },
                { en: 'dreamy golden-hour glow with warm luminous quality', zh: '梦幻黄金时段光晕，温暖发光质感' }
              ],
              full: [
                { en: 'rich warm sunset amber light with soft golden atmosphere', zh: '丰富温暖的日落琥珀光，柔和金色氛围' },
                { en: 'dreamy golden-hour glow with warm luminous quality', zh: '梦幻黄金时段光晕，温暖发光质感' },
                { en: 'honey-toned golden light with romantic evening warmth', zh: '蜂蜜色调的金色光，带有浪漫夜晚温暖' }
              ]
            }
          },
          { value: 'harsh_direct',  label: '正午直射光',   en: 'strong direct midday sun',
            text: { en: 'direct sun', zh: '正午直射光' },
            fullSentence: 'strong direct midday sunlight with high-contrast sharp shadows', normalSentence: 'direct sun', shortPhrase: 'direct sunlight', keyword: 'direct sun' },
          { value: 'indoor_lamp',   label: '室内灯光',     en: 'indoor lamp warm light',
            text: { en: 'indoor lamp light', zh: '室内灯光' },
            fullSentence: 'warm indoor lamp light with cozy intimate quality', normalSentence: 'indoor lamp light', shortPhrase: 'lamp light', keyword: 'lamp light' },
          { value: 'mixed_light',   label: '混合光',       en: 'mixed natural and indoor light simultaneously',
            text: { en: 'mixed lighting', zh: '混合光' },
            fullSentence: 'mixed natural and indoor light coexisting naturally', normalSentence: 'mixed lighting', shortPhrase: 'mixed light', keyword: 'mixed light' }
        ]
      },
      {
        id: 'light_source_detail',
        name: '光线来源（细节特用）',
        type: 'radio',
        appliesTo: ['detail'],
        options: [
          { value: 'focused_spot',  label: '集中点光源', en: 'focused spot light for maximum detail clarity',
            text: { en: 'focused spotlight', zh: '集中点光源' },
            fullSentence: 'focused spot light highlighting material luster and surface details', normalSentence: 'focused spotlight', shortPhrase: 'spot light', keyword: 'focused light' },
          { value: 'through_light', label: '透射光',     en: 'light passing through fabric showing translucency',
            text: { en: 'transmitted light', zh: '透射光' },
            fullSentence: 'light passing through fabric revealing translucency and weave structure', normalSentence: 'transmitted light', shortPhrase: 'backlight through fabric', keyword: 'back light' },
          { value: 'micro_side',    label: '微侧光',     en: 'slight side light for texture relief',
            text: { en: 'slight side light', zh: '微侧光' },
            fullSentence: 'subtle side light creating gentle surface relief for texture detail', normalSentence: 'slight side light', shortPhrase: 'side light', keyword: 'side light' }
        ]
      },
      {
        id: 'light_intensity',
        name: '光线强度',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'soft_diffused', label: '柔和漫射光', en: 'soft diffused light with no harsh shadows',
            text: { en: 'soft diffused light', zh: '柔和漫射光' },
            fullSentence: 'soft diffused light with no harsh shadows, gentle and even', normalSentence: 'soft diffused light', shortPhrase: 'soft diffused', keyword: 'soft light',
            synonyms: {
              safe: [
                { en: 'gently diffused light with even soft quality and no hard edges', zh: '柔和漫射光，均匀细腻无硬边' },
                { en: 'quiet even diffused light with a clean soft atmosphere', zh: '安静均匀的漫射光，干净柔和的氛围' }
              ],
              full: [
                { en: 'gently diffused light with even soft quality and no hard edges', zh: '柔和漫射光，均匀细腻无硬边' },
                { en: 'quiet even diffused light with a clean soft atmosphere', zh: '安静均匀的漫射光，干净柔和的氛围' },
                { en: 'calm enveloping soft light without directional harshness', zh: '平静包裹的柔光，无方向性刺眼感' }
              ]
            }
          },
          { value: 'medium',        label: '中等强度',   en: 'medium intensity light with gentle shadows',
            text: { en: 'medium light', zh: '中等强度' },
            fullSentence: 'medium intensity light with gentle dimensional shadows', normalSentence: 'medium light', shortPhrase: 'medium light', keyword: 'medium light' },
          { value: 'high_contrast', label: '强烈高对比', en: 'strong high-contrast light with bold shadows',
            text: { en: 'high contrast light', zh: '强烈高对比' },
            fullSentence: 'strong high-contrast lighting with bold dramatic shadows', normalSentence: 'high contrast light', shortPhrase: 'high contrast', keyword: 'dramatic light' }
        ]
      },
      {
        id: 'light_mood',
        name: '整体光感',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'accurate',      label: '色彩准确',   en: 'accurate color rendering',
            text: { en: 'accurate colors', zh: '色彩准确' },
            fullSentence: 'with accurate natural color rendering', normalSentence: 'accurate colors', shortPhrase: 'accurate color', keyword: 'accurate color' },
          { value: 'slightly_over', label: '轻微过曝',   en: 'slightly overexposed airy look',
            text: { en: 'slightly overexposed', zh: '轻微过曝' },
            fullSentence: 'slightly overexposed with an airy bright atmospheric feel', normalSentence: 'slightly overexposed', shortPhrase: 'slightly bright', keyword: 'bright airy',
            synonyms: {
              safe: [
                { en: 'gently overexposed with clean airy brightness', zh: '轻微过曝，干净通透的明亮感' },
                { en: 'softly bright with a light-filled clean aesthetic', zh: '柔和明亮，充满光感的干净美学' }
              ],
              full: [
                { en: 'gently overexposed with clean airy brightness', zh: '轻微过曝，干净通透的明亮感' },
                { en: 'softly bright with a light-filled clean aesthetic', zh: '柔和明亮，充满光感的干净美学' }
              ]
            }
          },
          { value: 'slightly_under',label: '轻微欠曝',   en: 'slightly underexposed moody look',
            text: { en: 'slightly underexposed', zh: '轻微欠曝' },
            fullSentence: 'slightly underexposed with a quiet moody depth', normalSentence: 'slightly underexposed', shortPhrase: 'moody dark', keyword: 'moody',
            synonyms: {
              safe: [
                { en: 'gently underexposed with quiet atmospheric depth', zh: '轻微欠曝，安静有氛围感的深度' },
                { en: 'softly subdued with a contemplative moody quality', zh: '柔和克制，带有沉思感的情绪质感' }
              ],
              full: [
                { en: 'gently underexposed with quiet atmospheric depth', zh: '轻微欠曝，安静有氛围感的深度' },
                { en: 'softly subdued with a contemplative moody quality', zh: '柔和克制，带有沉思感的情绪质感' }
              ]
            }
          }
        ]
      }
    ]
  },

  // ── M6 画面构图 ────────────────────────────
  {
    id: 'composition',
    name: '画面构图',
    appliesTo: ['main','model','scene','detail'],
    fields: [
      {
        id: 'framing',
        name: '构图方式',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'center_sym',   label: '居中对称构图', en: 'centered symmetrical composition',
            text: { en: 'centered composition', zh: '居中对称构图' },
            fullSentence: 'subject centered symmetrically in frame', normalSentence: 'centered composition', shortPhrase: 'centered', keyword: 'centered' },
          { value: 'rule_of_3',   label: '黄金分割构图', en: 'rule of thirds composition',
            text: { en: 'rule of thirds', zh: '黄金分割构图' },
            fullSentence: 'subject placed at rule-of-thirds intersection for natural balance', normalSentence: 'rule of thirds', shortPhrase: 'rule of thirds', keyword: 'thirds',
            synonyms: {
              safe: [
                { en: 'subject positioned at golden proportion point for balanced composition', zh: '主体置于黄金比例点，构图均衡' },
                { en: 'natural rule-of-thirds framing with elegant visual balance', zh: '自然的三分法构图，优雅的视觉平衡' }
              ],
              full: [
                { en: 'subject positioned at golden proportion point for balanced composition', zh: '主体置于黄金比例点，构图均衡' },
                { en: 'natural rule-of-thirds framing with elegant visual balance', zh: '自然的三分法构图，优雅的视觉平衡' }
              ]
            }
          },
          { value: 'asymmetric',  label: '不对称构图', en: 'asymmetric compositional balance',
            text: { en: 'asymmetric framing', zh: '不对称构图' },
            fullSentence: 'asymmetric composition with figure one side and scene the other', normalSentence: 'asymmetric framing', shortPhrase: 'asymmetric', keyword: 'asymmetric' },
          { value: 'negative',    label: '留白构图',   en: 'generous negative space composition',
            text: { en: 'negative space', zh: '留白构图' },
            fullSentence: 'generous negative space around subject creating breathing room', normalSentence: 'negative space', shortPhrase: 'negative space', keyword: 'negative space',
            synonyms: {
              safe: [
                { en: 'expansive negative space allowing subject to breathe', zh: '宽阔的负空间，让主体自由呼吸' },
                { en: 'generous surrounding space with open airy composition', zh: '宽裕的环绕空间，开阔通透的构图' }
              ],
              full: [
                { en: 'expansive negative space allowing subject to breathe', zh: '宽阔的负空间，让主体自由呼吸' },
                { en: 'generous surrounding space with open airy composition', zh: '宽裕的环绕空间，开阔通透的构图' }
              ]
            }
          },
          { value: 'framed',      label: '框架构图',   en: 'frame-within-frame composition',
            text: { en: 'framed composition', zh: '框架构图' },
            fullSentence: 'frame-within-frame composition using architectural elements', normalSentence: 'framed composition', shortPhrase: 'framed', keyword: 'framed' },
          { value: 'leading_line',label: '引导线构图', en: 'leading line composition',
            text: { en: 'leading lines', zh: '引导线构图' },
            fullSentence: 'leading lines guiding the eye toward the subject', normalSentence: 'leading lines', shortPhrase: 'leading lines', keyword: 'leading lines' }
        ]
      },
      {
        id: 'shot_scale',
        name: '景别镜头',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'full_body',    label: '全身景',         en: 'full body shot head to toe',
            text: { en: 'full body shot', zh: '全身景' },
            fullSentence: 'full body shot from head to toe showing complete outfit', normalSentence: 'full body shot', shortPhrase: 'full body', keyword: 'full body' },
          { value: 'upper_body',   label: '上半身景',       en: 'upper body shot head to hip',
            text: { en: 'upper body shot', zh: '上半身景' },
            fullSentence: 'upper body shot from head to hip highlighting top garment', normalSentence: 'upper body shot', shortPhrase: 'upper body', keyword: 'upper body' },
          { value: 'half_body',    label: '半身景',         en: 'half body shot head to waist',
            text: { en: 'half body shot', zh: '半身景' },
            fullSentence: 'half body shot from head to waist focusing on upper garment', normalSentence: 'half body shot', shortPhrase: 'half body', keyword: 'half body' },
          { value: 'detail_shot',  label: '特写景',         en: 'close-up detail shot',
            text: { en: 'close-up shot', zh: '特写景' },
            fullSentence: 'close-up shot on specific garment detail area', normalSentence: 'close-up shot', shortPhrase: 'close-up', keyword: 'close-up' },
          { value: 'full_with_env',label: '全身带环境',     en: 'full body shot with visible environment',
            text: { en: 'full body with environment', zh: '全身带环境' },
            fullSentence: 'full figure shown within visible environment context', normalSentence: 'full body with environment', shortPhrase: 'full with setting', keyword: 'environmental shot' },
          { value: 'mid_with_env', label: '中景带环境',     en: 'mid shot with surrounding environment',
            text: { en: 'mid shot with scene', zh: '中景带环境' },
            fullSentence: 'mid-shot figure with surrounding environment visible', normalSentence: 'mid shot with scene', shortPhrase: 'mid with scene', keyword: 'mid shot' },
          { value: 'wide_env',     label: '远景人物入场景', en: 'wide shot person small in large environment',
            text: { en: 'wide environmental shot', zh: '远景人物入场景' },
            fullSentence: 'wide shot with figure small in large environment, scene dominant', normalSentence: 'wide environmental shot', shortPhrase: 'wide shot', keyword: 'wide' }
        ]
      },
      {
        id: 'dof',
        name: '景深控制',
        type: 'radio',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'all_sharp',    label: '全景清晰无景深', en: 'everything in sharp focus, no depth of field',
            text: { en: 'all in focus', zh: '全景清晰无景深' },
            fullSentence: 'everything in crisp sharp focus with no depth of field', normalSentence: 'all in focus', shortPhrase: 'all sharp', keyword: 'sharp' },
          { value: 'bg_slight',    label: '背景轻微虚化',   en: 'subject sharp, background slightly softened',
            text: { en: 'slight background blur', zh: '背景轻微虚化' },
            fullSentence: 'subject in sharp focus, background slightly softened', normalSentence: 'slight background blur', shortPhrase: 'slight blur', keyword: 'soft background',
            synonyms: {
              safe: [
                { en: 'subject crisp with gently softened background', zh: '主体清晰，背景柔和虚化' },
                { en: 'sharp subject against subtly blurred background', zh: '锐利的主体，背景轻微模糊' }
              ],
              full: [
                { en: 'subject crisp with gently softened background', zh: '主体清晰，背景柔和虚化' },
                { en: 'sharp subject against subtly blurred background', zh: '锐利的主体，背景轻微模糊' }
              ]
            }
          },
          { value: 'bg_deep',      label: '浅景深虚化背景', en: 'shallow depth of field with strongly blurred background',
            text: { en: 'shallow depth of field', zh: '浅景深虚化背景' },
            fullSentence: 'shallow depth of field with strongly blurred background, subject prominent', normalSentence: 'shallow depth of field', shortPhrase: 'bokeh', keyword: 'bokeh',
            synonyms: {
              safe: [
                { en: 'beautiful shallow focus with dreamy background separation', zh: '美丽的浅景深，梦幻的背景分离' },
                { en: 'subject isolated with generous background bokeh', zh: '主体突出，背景呈现丰富的虚化光斑' }
              ],
              full: [
                { en: 'beautiful shallow focus with dreamy background separation', zh: '美丽的浅景深，梦幻的背景分离' },
                { en: 'subject isolated with generous background bokeh', zh: '主体突出，背景呈现丰富的虚化光斑' }
              ]
            }
          },
          { value: 'layered',      label: '前中后景深层次感', en: 'layered depth with fore, mid, and background',
            text: { en: 'layered depth', zh: '前中后景深层次感' },
            fullSentence: 'cinematic layered depth with fore, mid, and background visible', normalSentence: 'layered depth', shortPhrase: 'layered depth', keyword: 'layers' }
        ]
      },
      {
        id: 'subject_fill',
        name: '主体占比',
        type: 'radio',
        appliesTo: ['main','detail'],
        options: [
          { value: 'fill_75',   label: '占画面75%以上', en: 'subject fills more than 75% of frame',
            text: { en: 'large fill', zh: '占画面75%以上' },
            fullSentence: 'subject filling more than 75% of the frame', normalSentence: 'large fill', shortPhrase: 'large fill', keyword: 'fill frame' },
          { value: 'fill_60',   label: '占画面60-75%',  en: 'subject fills 60-75% of frame',
            text: { en: 'standard fill', zh: '占画面60-75%' },
            fullSentence: 'subject filling approximately 60-75% of the frame', normalSentence: 'standard fill', shortPhrase: 'standard fill', keyword: 'standard' },
          { value: 'fill_full', label: '铺满画面无边距', en: 'subject fills frame edge to edge, no margin',
            text: { en: 'full frame fill', zh: '铺满画面无边距' },
            fullSentence: 'subject filling the frame completely edge to edge, no margins', normalSentence: 'full frame fill', shortPhrase: 'full frame', keyword: 'full frame' }
        ]
      }
    ]
  },

  // ── M7 模特描述 ────────────────────────────
  {
    id: 'model_desc',
    name: '模特描述',
    appliesTo: ['model','scene'],
    fields: [
      {
        id: 'skin_tone',
        name: '肤色',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'natural_light', label: '自然暖白肤色', en: 'natural warm light skin tone',
            text: { en: 'natural warm light skin', zh: '自然暖白肤色' },
            fullSentence: 'female model with natural warm light skin tone', normalSentence: 'natural warm light skin', shortPhrase: 'warm light skin', keyword: 'light skin' },
          { value: 'natural_cool',  label: '自然冷白肤色', en: 'natural cool light skin tone',
            text: { en: 'cool light skin', zh: '自然冷白肤色' },
            fullSentence: 'female model with natural cool porcelain skin', normalSentence: 'cool light skin', shortPhrase: 'cool light skin', keyword: 'cool skin' },
          { value: 'natural_tan',   label: '自然小麦肤色', en: 'natural tan healthy skin tone',
            text: { en: 'natural tan skin', zh: '自然小麦肤色' },
            fullSentence: 'female model with natural healthy tan complexion', normalSentence: 'natural tan skin', shortPhrase: 'tan skin', keyword: 'tan' },
          { value: 'natural_deep',  label: '自然深色肤色', en: 'natural deeper skin tone',
            text: { en: 'deeper skin tone', zh: '自然深色肤色' },
            fullSentence: 'female model with natural deeper warm skin tone', normalSentence: 'deeper skin tone', shortPhrase: 'deeper skin', keyword: 'warm skin' }
        ]
      },
      {
        id: 'face_shape',
        name: '脸型',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'oval',      label: '鹅蛋脸', en: 'oval face shape with balanced proportions',
            text: { en: 'oval face', zh: '鹅蛋脸' },
            fullSentence: 'oval face with balanced proportions and soft jawline', normalSentence: 'oval face', shortPhrase: 'oval face', keyword: 'oval face' },
          { value: 'round',     label: '圆形脸', en: 'round face with full cheeks',
            text: { en: 'round face', zh: '圆形脸' },
            fullSentence: 'round face with full soft cheeks, approachable appearance', normalSentence: 'round face', shortPhrase: 'round face', keyword: 'round face' },
          { value: 'square',    label: '方脸',   en: 'square face with defined angular jawline',
            text: { en: 'square face', zh: '方脸' },
            fullSentence: 'square face with defined jawline and bold presence', normalSentence: 'square face', shortPhrase: 'square jaw', keyword: 'angular' },
          { value: 'heart',     label: '心形脸', en: 'heart-shaped face with delicate features',
            text: { en: 'heart face', zh: '心形脸' },
            fullSentence: 'delicate heart-shaped face with defined cheekbones', normalSentence: 'heart face', shortPhrase: 'heart face', keyword: 'delicate' }
        ]
      },
      {
        id: 'hair_color',
        name: '发色和发型',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'black_straight',  label: '黑色直长发', en: 'long straight black hair',
            text: { en: 'long straight black hair', zh: '黑色直长发' },
            fullSentence: 'long straight black hair falling naturally', normalSentence: 'long straight black hair', shortPhrase: 'straight black hair', keyword: 'black hair' },
          { value: 'black_wavy',      label: '黑色微卷中长发', en: 'medium black hair with soft waves',
            text: { en: 'wavy black hair', zh: '黑色微卷中长发' },
            fullSentence: 'medium-length black hair with gentle natural waves', normalSentence: 'wavy black hair', shortPhrase: 'wavy dark hair', keyword: 'wavy hair' },
          { value: 'black_bun',       label: '黑色丸子头/发髻', en: 'black hair in a bun or updo',
            text: { en: 'hair in a bun', zh: '黑色丸子头/发髻' },
            fullSentence: 'black hair neatly gathered in a bun, clean and refined', normalSentence: 'hair in a bun', shortPhrase: 'bun hairstyle', keyword: 'bun' },
          { value: 'brown',           label: '棕色烫发', en: 'warm brown permed or wavy hair',
            text: { en: 'warm brown hair', zh: '棕色烫发' },
            fullSentence: 'warm brown hair with stylish waves', normalSentence: 'warm brown hair', shortPhrase: 'brown wavy hair', keyword: 'brown hair' },
          { value: 'short',           label: '短发', en: 'short chic hairstyle',
            text: { en: 'short hair', zh: '短发' },
            fullSentence: 'short chic hairstyle with clean lines', normalSentence: 'short hair', shortPhrase: 'short hair', keyword: 'short hair' }
        ]
      },
      {
        id: 'body_type',
        name: '体型',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'tall_slim',    label: '高挑纤细标准模特身形', en: 'tall slender model figure with long proportions',
            text: { en: 'tall slender figure', zh: '高挑纤细标准模特身形' },
            fullSentence: 'tall slender model figure with elegant long limb proportions', normalSentence: 'tall slender figure', shortPhrase: 'tall slim', keyword: 'tall' },
          { value: 'athletic',     label: '高挑健康运动身形', en: 'tall athletic healthy figure',
            text: { en: 'athletic figure', zh: '高挑健康运动身形' },
            fullSentence: 'tall athletic figure with healthy toned physique', normalSentence: 'athletic figure', shortPhrase: 'athletic', keyword: 'athletic' },
          { value: 'petite',       label: '娇小纤细身形', en: 'petite slender frame',
            text: { en: 'petite figure', zh: '娇小纤细身形' },
            fullSentence: 'petite delicate frame with natural proportions', normalSentence: 'petite figure', shortPhrase: 'petite', keyword: 'petite' },
          { value: 'natural',      label: '自然健康普通身形', en: 'natural healthy everyday figure',
            text: { en: 'natural figure', zh: '自然健康普通身形' },
            fullSentence: 'natural healthy everyday figure, relatable and approachable', normalSentence: 'natural figure', shortPhrase: 'natural build', keyword: 'natural',
            synonyms: {
              safe: [
                { en: 'genuinely natural body proportions, warm and relatable', zh: '真实自然的体型比例，温暖有亲和力' },
                { en: 'authentic everyday figure with natural healthy presence', zh: '真实的日常身形，自然健康的气质' }
              ],
              full: [
                { en: 'genuinely natural body proportions, warm and relatable', zh: '真实自然的体型比例，温暖有亲和力' },
                { en: 'authentic everyday figure with natural healthy presence', zh: '真实的日常身形，自然健康的气质' }
              ]
            }
          }
        ]
      },
      {
        id: 'model_vibe',
        name: '气质定位',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'cool_high',   label: '清冷高级感',   en: 'cool refined high-fashion presence',
            text: { en: 'cool refined look', zh: '清冷高级感' },
            fullSentence: 'cool refined high-fashion presence with understated allure', normalSentence: 'cool refined look', shortPhrase: 'cool refined', keyword: 'cool',
            synonyms: {
              safe: [
                { en: 'cool detached high-fashion presence with effortless allure', zh: '清冷疏离的高级时装感，不费力的魅力' },
                { en: 'icy refined aesthetic with quiet magnetic coolness', zh: '冷艳精致的美学，静谧的磁场感' }
              ],
              full: [
                { en: 'remote cool beauty with fashion-forward high-art sensibility', zh: '疏远的清冷美感，具有前卫高艺术感' },
                { en: 'chilly editorial presence with languid refined elegance', zh: '冷感大片气质，慵懒精致的优雅' },
                { en: 'cool detached high-fashion presence with effortless allure', zh: '清冷疏离的高级时装感，不费力的魅力' }
              ]
            }
          },
          { value: 'warm_girl',   label: '亲和女邻女孩', en: 'warm approachable girl-next-door quality',
            text: { en: 'approachable warm look', zh: '亲和女邻女孩' },
            fullSentence: 'warm approachable girl-next-door quality, natural and genuine', normalSentence: 'approachable warm look', shortPhrase: 'approachable', keyword: 'approachable',
            synonyms: {
              safe: [
                { en: 'warm friendly approachable quality with natural relatable charm', zh: '温暖亲切的气质，自然真实的亲和力' },
                { en: 'girl-next-door warmth with genuine easy presence', zh: '邻家女孩的温暖感，真实从容' }
              ],
              full: [
                { en: 'open friendly energy with wholesome natural vibe', zh: '开朗友善的能量，健康自然的气息' },
                { en: 'soft inviting presence with warm everyday authenticity', zh: '柔和迷人的气质，带有温暖的日常真实感' },
                { en: 'warm friendly approachable quality with natural relatable charm', zh: '温暖亲切的气质，自然真实的亲和力' }
              ]
            }
          },
          { value: 'dry_chic',    label: '干练知性感',   en: 'sharp intellectual composure',
            text: { en: 'intellectual composure', zh: '干练知性感' },
            fullSentence: 'sharp intellectual composure with confident self-possession', normalSentence: 'intellectual composure', shortPhrase: 'intellectual', keyword: 'chic',
            synonyms: {
              safe: [
                { en: 'sharp intellectual composure with polished confident ease', zh: '犀利知性的从容感，精炼自信' },
                { en: 'smart put-together chic with quiet professional authority', zh: '干练整洁的时髦感，有低调的职场气场' }
              ],
              full: [
                { en: 'cerebral refined presence with articulate fashion intelligence', zh: '理性精炼的气质，具有清晰的时尚品位' },
                { en: 'composed professional elegance with modern intellectual edge', zh: '从容的职业优雅，带有现代知性锋芒' },
                { en: 'sharp intellectual composure with polished confident ease', zh: '犀利知性的从容感，精炼自信' }
              ]
            }
          },
          { value: 'street_edge', label: '街头潮流感',   en: 'street-edge fashion attitude',
            text: { en: 'street edge look', zh: '街头潮流感' },
            fullSentence: 'street-edge fashion attitude with bold individual personality', normalSentence: 'street edge look', shortPhrase: 'street edge', keyword: 'street edge',
            synonyms: {
              safe: [
                { en: 'bold street-fashion attitude with fresh urban edge', zh: '大胆的街头时尚态度，鲜活的都市锋芒' },
                { en: 'edgy cool street personality with confident individual style', zh: '有棱角的酷感街头个性，自信的个人风格' }
              ],
              full: [
                { en: 'raw urban energy with unapologetic street aesthetic', zh: '原始的都市能量，毫不妥协的街头美学' },
                { en: 'youth street-culture vibe with fresh expressive presence', zh: '年轻街头文化气息，鲜活有表现力' },
                { en: 'bold street-fashion attitude with fresh urban edge', zh: '大胆的街头时尚态度，鲜活的都市锋芒' }
              ]
            }
          },
          { value: 'natural_life',label: '自然生活感',   en: 'natural everyday lifestyle quality',
            text: { en: 'natural lifestyle look', zh: '自然生活感' },
            fullSentence: 'natural everyday lifestyle quality, relaxed and genuine', normalSentence: 'natural lifestyle look', shortPhrase: 'lifestyle', keyword: 'lifestyle',
            synonyms: {
              safe: [
                { en: 'genuine everyday naturalness with relaxed lifestyle warmth', zh: '真实日常的自然感，轻松生活的温度' },
                { en: 'unforced authentic living quality with easy real-life energy', zh: '不做作的真实生活感，轻松真实的能量' }
              ],
              full: [
                { en: 'candid everyday presence with honest natural warmth', zh: '随性日常的气质，真实自然的温度' },
                { en: 'wholesome natural lifestyle vibe with unhurried real ease', zh: '健康自然的生活气息，从容真实' },
                { en: 'genuine everyday naturalness with relaxed lifestyle warmth', zh: '真实日常的自然感，轻松生活的温度' }
              ]
            }
          }
        ]
      },
      {
        id: 'face_direction',
        name: '面部处理方式',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'front_clear',  label: '正面清晰呈现五官', en: 'face shown clearly facing front',
            text: { en: 'clear front face', zh: '正面清晰呈现五官' },
            fullSentence: 'face shown clearly facing front, warm and approachable', normalSentence: 'clear front face', shortPhrase: 'facing camera', keyword: 'front face' },
          { value: 'three_quarter',label: '3/4侧脸',          en: 'face at 3/4 angle',
            text: { en: '3/4 face angle', zh: '3/4侧脸' },
            fullSentence: 'face turned slightly at a natural 3/4 angle', normalSentence: '3/4 face angle', shortPhrase: '3/4 face', keyword: '3/4 angle' },
          { value: 'side_far_face',label: '侧脸看向远方',     en: 'side profile gazing into distance',
            text: { en: 'side profile', zh: '侧脸看向远方' },
            fullSentence: 'face in soft side profile gazing into the distance', normalSentence: 'side profile', shortPhrase: 'side profile', keyword: 'side profile' },
          { value: 'back_no_face', label: '背面不露脸',       en: 'back facing no face visible',
            text: { en: 'back facing', zh: '背面不露脸' },
            fullSentence: 'completely back-facing, no face visible, mysterious', normalSentence: 'back facing', shortPhrase: 'no face', keyword: 'back' },
          { value: 'low_partial',  label: '低头/遮挡部分面部', en: 'head down or partially obscured face',
            text: { en: 'partially obscured face', zh: '低头/遮挡部分面部' },
            fullSentence: 'head gently bowed with face partially obscured', normalSentence: 'partially obscured face', shortPhrase: 'face hidden', keyword: 'low head' }
        ]
      }
    ]
  },

  // ── M8 换装指令 ────────────────────────────
  {
    id: 'outfit_instruction',
    name: '换装指令',
    appliesTo: ['model','scene'],
    fields: [
      {
        id: 'transfer_strictness',
        name: '服装还原严格程度',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'strict',    label: '最严格还原（主图级别）', en: 'strictest garment reproduction',
            text: { en: 'garment reproduced exactly as reference', zh: '最严格还原（主图级别）' },
            fullSentence: 'The garment must be reproduced exactly as shown in the reference photo, preserving every color, texture, seam, and design detail with absolute fidelity. No modifications of any kind are permitted.',
            normalSentence: 'garment reproduced exactly as reference', shortPhrase: 'exact reproduction', keyword: 'exact' },
          { value: 'standard',  label: '标准还原（详情页级别）', en: 'standard garment reproduction',
            text: { en: 'garment accurately reproduced with core details preserved', zh: '标准还原（详情页级别）' },
            fullSentence: 'Core garment details must be accurately reproduced as shown in the reference. Minor environmental or tonal variations from the scene context are acceptable.',
            normalSentence: 'garment accurately reproduced with core details preserved', shortPhrase: 'accurate reproduction', keyword: 'accurate' }
        ]
      },
      {
        id: 'wearing_state',
        name: '穿着状态',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'flat_neat',     label: '平整展示无褶皱', en: 'garment worn smooth and wrinkle-free',
            text: { en: 'smooth neat fit', zh: '平整展示无褶皱' },
            fullSentence: 'garment worn smooth and wrinkle-free, clean presentation', normalSentence: 'smooth neat fit', shortPhrase: 'neat fit', keyword: 'neat' },
          { value: 'natural_wrinkle',label: '运动自然产生褶皱', en: 'natural motion wrinkles from movement',
            text: { en: 'natural wrinkles', zh: '运动自然产生褶皱' },
            fullSentence: 'natural motion wrinkles from movement, authentic and lived-in', normalSentence: 'natural wrinkles', shortPhrase: 'natural wrinkle', keyword: 'natural' },
          { value: 'auto_fabric',   label: '根据面料特性自然垂坠', en: 'fabric falls naturally per its material character',
            text: { en: 'natural fabric behavior', zh: '根据面料特性自然垂坠' },
            fullSentence: 'fabric falls and behaves naturally according to its material properties', normalSentence: 'natural fabric behavior', shortPhrase: 'natural fall', keyword: 'natural' }
        ]
      },
      {
        id: 'prohibited_changes',
        name: '禁止修改项',
        type: 'checkbox',
        appliesTo: ['model','scene'],
        options: [
          { value: 'no_color_change',   label: '不得修改服装颜色',     en: 'no changes to garment color' },
          { value: 'no_detail_change',  label: '不得修改核心设计细节', en: 'no changes to core design details' },
          { value: 'no_silhouette',     label: '不得修改廓形版型',     en: 'no changes to garment silhouette' },
          { value: 'no_style_shift',    label: '不得将服装风格改变',   en: 'do not alter garment style' },
          { value: 'no_fabric_change',  label: '不得修改面料质感',     en: 'no changes to fabric texture' }
        ]
      },
      {
        id: 'blend_quality',
        name: '融合质量要求',
        type: 'radio',
        appliesTo: ['model','scene'],
        options: [
          { value: 'ecom_quality', label: '标准电商级别', en: 'standard e-commerce quality, natural and realistic',
            text: { en: 'e-commerce quality blend', zh: '标准电商级别' },
            fullSentence: 'standard e-commerce quality with natural seamless integration', normalSentence: 'e-commerce quality blend', shortPhrase: 'e-commerce quality', keyword: 'commercial quality' },
          { value: 'campaign',     label: '品牌大片级别', en: 'campaign quality, seamless blend',
            text: { en: 'campaign quality blend', zh: '品牌大片级别' },
            fullSentence: 'campaign-quality seamless blend with no visible compositing', normalSentence: 'campaign quality blend', shortPhrase: 'campaign quality', keyword: 'campaign quality' }
        ]
      }
    ]
  },

  // ── M9 场景描述 ────────────────────────────
  {
    id: 'scene_desc',
    name: '场景描述',
    appliesTo: ['scene'],
    fields: [
      {
        id: 'scene_source',
        name: '场景来源',
        type: 'radio',
        appliesTo: ['scene'],
        options: [
          { value: 'text_only',  label: '纯提示词描述场景', en: 'scene described entirely through text prompt',
            text: { en: 'scene described entirely through text prompt', zh: '纯提示词描述场景' } },
          { value: 'reference',  label: '上传场景参考图',   en: 'scene generated based on uploaded reference image',
            text: { en: 'scene generated based on uploaded reference image', zh: '上传场景参考图' } }
        ]
      },
      {
        id: 'scene_type',
        name: '场景类型',
        type: 'radio',
        appliesTo: ['scene'],
        options: [
          { value: 'cafe',         label: '咖啡馆/下午茶',   en: 'cozy café or afternoon tea setting',
            text: { en: 'warm café setting', zh: '咖啡馆/下午茶' },
            fullSentence: 'cozy café setting with warm intimate atmosphere', normalSentence: 'warm café setting', shortPhrase: 'café setting', keyword: 'café',
            synonyms: {
              safe: [
                { en: 'warm intimate coffee shop with unhurried quiet atmosphere', zh: '温暖私密的咖啡馆，宁静悠闲的氛围' },
                { en: 'relaxed independent café with lived-in charm and soft warmth', zh: '放松有温度的独立咖啡馆，带有生活气息' }
              ],
              full: [
                { en: 'warm intimate coffee shop with unhurried quiet atmosphere', zh: '温暖私密的咖啡馆，宁静悠闲的氛围' },
                { en: 'relaxed independent café with lived-in charm and soft warmth', zh: '放松有温度的独立咖啡馆，带有生活气息' },
                { en: 'snug café corner with afternoon light and slow-paced ambiance', zh: '温馨的咖啡馆角落，午后光线，慢节奏' }
              ]
            }
          },
          { value: 'library',      label: '书房/图书馆',     en: 'library or study room setting',
            text: { en: 'library setting', zh: '书房/图书馆' },
            fullSentence: 'quiet library or study room with intellectual atmosphere', normalSentence: 'library setting', shortPhrase: 'library', keyword: 'library',
            synonyms: {
              safe: [
                { en: 'quiet scholarly atmosphere with book-lined walls and contemplative mood', zh: '安静的书卷气氛，书墙环绕，沉思的情绪' },
                { en: 'softly lit library space with reflective intellectual warmth', zh: '柔和灯光的图书馆空间，沉静的知性温度' }
              ],
              full: [
                { en: 'quiet scholarly atmosphere with book-lined walls and contemplative mood', zh: '安静的书卷气氛，书墙环绕，沉思的情绪' },
                { en: 'softly lit library space with reflective intellectual warmth', zh: '柔和灯光的图书馆空间，沉静的知性温度' }
              ]
            }
          },
          { value: 'home_indoor',  label: '家居室内',         en: 'cozy home interior',
            text: { en: 'home interior', zh: '家居室内' },
            fullSentence: 'warm comfortable home interior setting', normalSentence: 'home interior', shortPhrase: 'home interior', keyword: 'home',
            synonyms: {
              safe: [
                { en: 'warm lived-in home interior with comfortable domestic atmosphere', zh: '温暖有生活感的家居室内，舒适的居家氛围' },
                { en: 'cozy residential interior with soft natural light and personal warmth', zh: '温馨的住宅室内，柔和自然光，个人温度' }
              ],
              full: [
                { en: 'warm lived-in home interior with comfortable domestic atmosphere', zh: '温暖有生活感的家居室内，舒适的居家氛围' },
                { en: 'cozy residential interior with soft natural light and personal warmth', zh: '温馨的住宅室内，柔和自然光，个人温度' }
              ]
            }
          },
          { value: 'urban_street', label: '城市街头',         en: 'urban city street setting',
            text: { en: 'urban street', zh: '城市街头' },
            fullSentence: 'lively urban street setting with city energy', normalSentence: 'urban street', shortPhrase: 'city street', keyword: 'urban',
            synonyms: {
              safe: [
                { en: 'animated urban sidewalk with authentic city atmosphere', zh: '生动的城市人行道，真实的都市氛围' },
                { en: 'real city street with organic urban life and architectural context', zh: '真实的城市街道，有机的都市生活与建筑背景' }
              ],
              full: [
                { en: 'animated urban sidewalk with authentic city atmosphere', zh: '生动的城市人行道，真实的都市氛围' },
                { en: 'real city street with organic urban life and architectural context', zh: '真实的城市街道，有机的都市生活与建筑背景' }
              ]
            }
          },
          { value: 'minimal_space',label: '极简建筑空间',     en: 'minimal architectural space',
            text: { en: 'minimal space', zh: '极简建筑空间' },
            fullSentence: 'minimal architectural space with clean geometric restraint', normalSentence: 'minimal space', shortPhrase: 'minimal space', keyword: 'minimal',
            synonyms: {
              safe: [
                { en: 'spare architectural space with considered geometric beauty', zh: '简约的建筑空间，经过深思的几何美感' },
                { en: 'clean built environment with quiet spatial precision', zh: '干净的建筑环境，安静的空间精准感' }
              ],
              full: [
                { en: 'spare architectural space with considered geometric beauty', zh: '简约的建筑空间，经过深思的几何美感' },
                { en: 'clean built environment with quiet spatial precision', zh: '干净的建筑环境，安静的空间精准感' }
              ]
            }
          },
          { value: 'outdoor_nature',label: '户外自然',        en: 'outdoor natural environment',
            text: { en: 'outdoor nature', zh: '户外自然' },
            fullSentence: 'outdoor natural setting with organic atmospheric quality', normalSentence: 'outdoor nature', shortPhrase: 'outdoor nature', keyword: 'nature',
            synonyms: {
              safe: [
                { en: 'open natural outdoor environment with fresh organic atmosphere', zh: '开阔的自然户外环境，清新有机的氛围' },
                { en: 'real outdoor natural setting with clean natural light and space', zh: '真实的户外自然背景，干净的自然光与空间感' }
              ],
              full: [
                { en: 'open natural outdoor environment with fresh organic atmosphere', zh: '开阔的自然户外环境，清新有机的氛围' },
                { en: 'real outdoor natural setting with clean natural light and space', zh: '真实的户外自然背景，干净的自然光与空间感' }
              ]
            }
          },
          { value: 'beach',        label: '海边度假',         en: 'beach or coastal resort setting',
            text: { en: 'beach setting', zh: '海边度假' },
            fullSentence: 'bright coastal beach setting with holiday atmosphere', normalSentence: 'beach setting', shortPhrase: 'beach', keyword: 'beach',
            synonyms: {
              safe: [
                { en: 'sun-filled beach setting with breezy holiday spirit', zh: '阳光充沛的海滩场景，清爽假日气息' },
                { en: 'light coastal atmosphere with warm sand and easy summer mood', zh: '轻盈的海岸氛围，温暖沙滩，轻松夏日情绪' }
              ],
              full: [
                { en: 'sun-filled beach setting with breezy holiday spirit', zh: '阳光充沛的海滩场景，清爽假日气息' },
                { en: 'light coastal atmosphere with warm sand and easy summer mood', zh: '轻盈的海岸氛围，温暖沙滩，轻松夏日情绪' }
              ]
            }
          },
          { value: 'european',     label: '欧式室外空间',     en: 'European outdoor architectural space',
            text: { en: 'European setting', zh: '欧式室外空间' },
            fullSentence: 'classic European outdoor setting with refined architectural backdrop', normalSentence: 'European setting', shortPhrase: 'European outdoor', keyword: 'European',
            synonyms: {
              safe: [
                { en: 'softly aged European architectural backdrop with quiet cultural elegance', zh: '柔和老欧洲建筑背景，静谧的文化优雅' },
                { en: 'Old World European outdoor space with cultured restraint', zh: '旧世界欧式户外空间，有文化涵养的克制感' }
              ],
              full: [
                { en: 'softly aged European architectural backdrop with quiet cultural elegance', zh: '柔和老欧洲建筑背景，静谧的文化优雅' },
                { en: 'Old World European outdoor space with cultured restraint', zh: '旧世界欧式户外空间，有文化涵养的克制感' }
              ]
            }
          },
          { value: 'new_chinese',  label: '新中式空间',       en: 'new Chinese contemporary interior or courtyard',
            text: { en: 'new Chinese space', zh: '新中式空间' },
            fullSentence: 'contemporary new Chinese space with refined oriental aesthetic', normalSentence: 'new Chinese space', shortPhrase: 'Chinese aesthetic space', keyword: 'Chinese aesthetic',
            synonyms: {
              safe: [
                { en: 'modern Chinese-inspired setting with quiet poetic spatial atmosphere', zh: '现代中式风格空间，安静诗意的空间氛围' },
                { en: 'refined new Chinese environment with understated oriental elegance', zh: '精致的新中式环境，含蓄的东方典雅' }
              ],
              full: [
                { en: 'modern Chinese-inspired setting with quiet poetic spatial atmosphere', zh: '现代中式风格空间，安静诗意的空间氛围' },
                { en: 'refined new Chinese environment with understated oriental elegance', zh: '精致的新中式环境，含蓄的东方典雅' }
              ]
            }
          }
        ]
      },
      {
        id: 'scene_time',
        name: '时间段',
        type: 'radio',
        appliesTo: ['scene'],
        options: [
          { value: 'morning',      label: '清晨', en: 'early morning with cool fresh light',
            text: { en: 'morning light', zh: '清晨' },
            fullSentence: 'early morning light with cool fresh clarity', normalSentence: 'morning light', shortPhrase: 'morning', keyword: 'morning',
            synonyms: {
              safe: [
                { en: 'quiet cool morning with clean fresh early light', zh: '安静清凉的清晨，清新洁净的早光' },
                { en: 'soft dawn light with crisp morning atmosphere', zh: '柔和的晨光，清爽的早晨氛围' }
              ],
              full: [
                { en: 'quiet cool morning with clean fresh early light', zh: '安静清凉的清晨，清新洁净的早光' },
                { en: 'soft dawn light with crisp morning atmosphere', zh: '柔和的晨光，清爽的早晨氛围' }
              ]
            }
          },
          { value: 'daytime',      label: '白天', en: 'bright natural daytime light',
            text: { en: 'daytime light', zh: '白天' },
            fullSentence: 'bright natural daytime light with clear visibility', normalSentence: 'daytime light', shortPhrase: 'daytime', keyword: 'daytime' },
          { value: 'afternoon',    label: '午后', en: 'warm afternoon side light',
            text: { en: 'afternoon light', zh: '午后' },
            fullSentence: 'warm afternoon light with golden side illumination', normalSentence: 'afternoon light', shortPhrase: 'afternoon', keyword: 'afternoon',
            synonyms: {
              safe: [
                { en: 'lazy warm afternoon with gentle side light', zh: '慵懒温暖的午后，柔和的侧光' },
                { en: 'soft golden afternoon with unhurried warm atmosphere', zh: '柔和金色的午后，从容温暖的氛围' }
              ],
              full: [
                { en: 'lazy warm afternoon with gentle side light', zh: '慵懒温暖的午后，柔和的侧光' },
                { en: 'soft golden afternoon with unhurried warm atmosphere', zh: '柔和金色的午后，从容温暖的氛围' }
              ]
            }
          },
          { value: 'golden_hour',  label: '黄金时段', en: 'golden hour warm sunset light',
            text: { en: 'golden hour', zh: '黄金时段' },
            fullSentence: 'warm glowing golden hour light at sunset', normalSentence: 'golden hour', shortPhrase: 'golden hour', keyword: 'golden hour',
            synonyms: {
              safe: [
                { en: 'rich amber golden hour with romantic sunset warmth', zh: '丰富琥珀色的黄金时段，浪漫日落温暖' },
                { en: 'dreamy sunset golden light with honey-toned atmosphere', zh: '梦幻日落金光，蜂蜜色调的暖氛' }
              ],
              full: [
                { en: 'rich amber golden hour with romantic sunset warmth', zh: '丰富琥珀色的黄金时段，浪漫日落温暖' },
                { en: 'dreamy sunset golden light with honey-toned atmosphere', zh: '梦幻日落金光，蜂蜜色调的暖氛' }
              ]
            }
          },
          { value: 'rainy_day',    label: '阴天', en: 'overcast rainy day soft light',
            text: { en: 'overcast light', zh: '阴天' },
            fullSentence: 'overcast diffused light with quiet soft atmosphere', normalSentence: 'overcast light', shortPhrase: 'overcast', keyword: 'overcast' },
          { value: 'night_indoor', label: '夜晚室内', en: 'indoor night lamp light',
            text: { en: 'night interior', zh: '夜晚室内' },
            fullSentence: 'warm indoor lamp light at night with intimate cozy glow', normalSentence: 'night interior', shortPhrase: 'night interior', keyword: 'night interior' }
        ]
      },
      {
        id: 'scene_space_feel',
        name: '场景空间感',
        type: 'radio',
        appliesTo: ['scene'],
        options: [
          { value: 'cozy_small',  label: '温馨小巧的觉感', en: 'small cozy intimate feeling space',
            text: { en: 'cozy intimate space', zh: '温馨小巧的觉感' },
            fullSentence: 'small cozy intimate feeling space with warm enveloping atmosphere', normalSentence: 'cozy intimate space', shortPhrase: 'cozy intimate', keyword: 'cozy',
            synonyms: {
              safe: [
                { en: 'warmly contained intimate space with embracing atmosphere', zh: '温暖围合的亲密空间，有包裹感的氛围' },
                { en: 'snug small-scale setting with personal warmth', zh: '温馨小尺度的场景，有个人温度' }
              ],
              full: [
                { en: 'warmly contained intimate space with embracing atmosphere', zh: '温暖围合的亲密空间，有包裹感的氛围' },
                { en: 'snug small-scale setting with personal warmth', zh: '温馨小尺度的场景，有个人温度' }
              ]
            }
          },
          { value: 'wide_open',   label: '宽敞明亮的空间', en: 'wide open bright spacious setting',
            text: { en: 'open spacious', zh: '宽敞明亮的空间' },
            fullSentence: 'wide open bright space with generous airy atmosphere', normalSentence: 'open spacious', shortPhrase: 'spacious', keyword: 'spacious' },
          { value: 'empty_solo',  label: '空旷无人的状态', en: 'empty quiet space with only the model',
            text: { en: 'empty space', zh: '空旷无人的状态' },
            fullSentence: 'quiet empty space with only the model, clean and focused', normalSentence: 'empty space', shortPhrase: 'empty quiet', keyword: 'empty' },
          { value: 'light_crowd', label: '带轻微背景人群', en: 'lightly blurred crowd in background',
            text: { en: 'blurred background people', zh: '带轻微背景人群' },
            fullSentence: 'lightly blurred background crowd suggesting real-life atmosphere', normalSentence: 'blurred background people', shortPhrase: 'background crowd', keyword: 'crowd blur' }
        ]
      },
      {
        id: 'scene_color_tone',
        name: '场景色调',
        type: 'radio',
        appliesTo: ['scene'],
        options: [
          { value: 'warm_rice',   label: '暖米色调', en: 'warm muted rice and warm neutral tones',
            text: { en: 'warm neutral tones', zh: '暖米色调' },
            fullSentence: 'warm muted rice and neutral tones throughout', normalSentence: 'warm neutral tones', shortPhrase: 'warm neutral', keyword: 'warm',
            synonyms: {
              safe: [
                { en: 'enveloping warm neutral palette with soft beige warmth', zh: '温暖围合的中性色调，柔和米色温度' },
                { en: 'gentle warm earthy tones creating comfortable atmosphere', zh: '温柔的暖大地色调，营造舒适氛围' }
              ],
              full: [
                { en: 'enveloping warm neutral palette with soft beige warmth', zh: '温暖围合的中性色调，柔和米色温度' },
                { en: 'gentle warm earthy tones creating comfortable atmosphere', zh: '温柔的暖大地色调，营造舒适氛围' }
              ]
            }
          },
          { value: 'cool_white',  label: '冷白渐清调', en: 'cool clean white tones',
            text: { en: 'cool clean tones', zh: '冷白渐清调' },
            fullSentence: 'cool clean white and pale grey tones, fresh and modern', normalSentence: 'cool clean tones', shortPhrase: 'cool white', keyword: 'cool white',
            synonyms: {
              safe: [
                { en: 'crisp cool white palette with modern clean clarity', zh: '清爽的冷白色调，现代干净的清晰感' },
                { en: 'fresh pale cool tones with precise clean atmosphere', zh: '清新的浅冷色调，精准干净的氛围' }
              ],
              full: [
                { en: 'crisp cool white palette with modern clean clarity', zh: '清爽的冷白色调，现代干净的清晰感' },
                { en: 'fresh pale cool tones with precise clean atmosphere', zh: '清新的浅冷色调，精准干净的氛围' }
              ]
            }
          },
          { value: 'morandi',     label: '低饱莫兰迪调', en: 'low saturation Morandi muted tones',
            text: { en: 'muted Morandi palette', zh: '低饱莫兰迪调' },
            fullSentence: 'desaturated Morandi tones with quiet refined sophistication', normalSentence: 'muted Morandi palette', shortPhrase: 'muted tones', keyword: 'muted',
            synonyms: {
              safe: [
                { en: 'softly desaturated Morandi color palette with quiet elegance', zh: '柔和低饱和的莫兰迪色调，静谧优雅' },
                { en: 'low-saturation muted tones with understated refined quality', zh: '低饱和的哑调色彩，低调精致的质感' }
              ],
              full: [
                { en: 'softly desaturated Morandi color palette with quiet elegance', zh: '柔和低饱和的莫兰迪色调，静谧优雅' },
                { en: 'low-saturation muted tones with understated refined quality', zh: '低饱和的哑调色彩，低调精致的质感' }
              ]
            }
          },
          { value: 'nature_green',label: '自然绿植调', en: 'natural green plant tones',
            text: { en: 'natural green tones', zh: '自然绿植调' },
            fullSentence: 'fresh natural green and plant tones for organic freshness', normalSentence: 'natural green tones', shortPhrase: 'green tones', keyword: 'green' },
          { value: 'dark_moody',  label: '深色沉稳调', en: 'deep dark moody sophisticated tones',
            text: { en: 'dark moody tones', zh: '深色沉稳调' },
            fullSentence: 'deep dark moody tones with sophisticated gravity', normalSentence: 'dark moody tones', shortPhrase: 'dark moody', keyword: 'moody',
            synonyms: {
              safe: [
                { en: 'deeply saturated moody palette with quiet dramatic depth', zh: '深度饱和的情绪调色板，安静的戏剧深度' },
                { en: 'rich dark atmospheric tones with composed gravitas', zh: '丰富深色的大气调子，从容的沉稳感' }
              ],
              full: [
                { en: 'deeply saturated moody palette with quiet dramatic depth', zh: '深度饱和的情绪调色板，安静的戏剧深度' },
                { en: 'rich dark atmospheric tones with composed gravitas', zh: '丰富深色的大气调子，从容的沉稳感' }
              ]
            }
          },
          { value: 'bright_high', label: '明亮高调', en: 'bright high-key tones',
            text: { en: 'bright high-key', zh: '明亮高调' },
            fullSentence: 'bright high-key tones with energetic clean brightness', normalSentence: 'bright high-key', shortPhrase: 'bright', keyword: 'bright' }
        ]
      },
      {
        id: 'scene_narrative',
        name: '场景氛围情绪',
        type: 'radio',
        appliesTo: ['scene'],
        options: [
          { value: 'healing_calm',  label: '治愈感开阔感', en: 'healing calm open atmospheric feeling',
            text: { en: 'healing open feeling', zh: '治愈感开阔感' },
            fullSentence: 'healing calm open atmosphere that invites slow breathing', normalSentence: 'healing open feeling', shortPhrase: 'healing calm', keyword: 'calm',
            synonyms: {
              safe: [
                { en: 'quietly healing atmosphere with wide open breathing space', zh: '安静治愈的氛围，宽阔的呼吸空间' },
                { en: 'restful open feeling with gentle therapeutic quality', zh: '舒缓开阔的感受，带有温柔的疗愈质感' }
              ],
              full: [
                { en: 'quietly healing atmosphere with wide open breathing space', zh: '安静治愈的氛围，宽阔的呼吸空间' },
                { en: 'restful open feeling with gentle therapeutic quality', zh: '舒缓开阔的感受，带有温柔的疗愈质感' },
                { en: 'soft open atmosphere with quietly restorative mood', zh: '柔和开阔的氛围，静谧的恢复性情绪' }
              ]
            }
          },
          { value: 'dreamy_life',   label: '浪漫飘逸生活态度', en: 'dreamy romantic effortless life attitude',
            text: { en: 'dreamy lifestyle', zh: '浪漫飘逸生活态度' },
            fullSentence: 'dreamy romantic effortless life attitude, unhurried and real', normalSentence: 'dreamy lifestyle', shortPhrase: 'dreamy', keyword: 'dreamy',
            synonyms: {
              safe: [
                { en: 'softly romantic atmosphere with quiet effortless living spirit', zh: '柔和浪漫的氛围，安静不费力的生活感' },
                { en: 'gentle dreamy lifestyle quality with natural unhurried ease', zh: '温柔梦幻的生活质感，自然从容' }
              ],
              full: [
                { en: 'softly romantic atmosphere with quiet effortless living spirit', zh: '柔和浪漫的氛围，安静不费力的生活感' },
                { en: 'gentle dreamy lifestyle quality with natural unhurried ease', zh: '温柔梦幻的生活质感，自然从容' }
              ]
            }
          },
          { value: 'urban_confidence',label: '清晰自信都市融入', en: 'clear confident urban energy',
            text: { en: 'urban confidence', zh: '清晰自信都市融入' },
            fullSentence: 'clear confident contemporary urban energy with active presence', normalSentence: 'urban confidence', shortPhrase: 'urban confident', keyword: 'urban' },
          { value: 'luxury_distance',label: '高级感克制距离美', en: 'refined distance and high fashion restraint',
            text: { en: 'high-fashion restraint', zh: '高级感克制距离美' },
            fullSentence: 'refined high-fashion restraint with magnetic cool distance', normalSentence: 'high-fashion restraint', shortPhrase: 'restrained luxury', keyword: 'luxury',
            synonyms: {
              safe: [
                { en: 'quiet luxury atmosphere with composed elegant detachment', zh: '安静奢华的氛围，从容优雅的疏离感' },
                { en: 'understated high-end allure with refined emotional restraint', zh: '低调高端的吸引力，精炼的情感克制' }
              ],
              full: [
                { en: 'quiet luxury atmosphere with composed elegant detachment', zh: '安静奢华的氛围，从容优雅的疏离感' },
                { en: 'understated high-end allure with refined emotional restraint', zh: '低调高端的吸引力，精炼的情感克制' }
              ]
            }
          },
          { value: 'free_vacation', label: '自由轻松度假感', en: 'free easy vacation holiday feeling',
            text: { en: 'vacation freedom', zh: '自由轻松度假感' },
            fullSentence: 'free easy vacation feeling with relaxed unhurried energy', normalSentence: 'vacation freedom', shortPhrase: 'vacation feel', keyword: 'vacation' },
          { value: 'story_evocative',label: '耐人寻味引人联想', en: 'story-evoking thought-provoking atmosphere',
            text: { en: 'evocative storytelling', zh: '耐人寻味引人联想' },
            fullSentence: 'story-evoking atmosphere that invites imagination and quiet reverie', normalSentence: 'evocative storytelling', shortPhrase: 'evocative', keyword: 'evocative',
            synonyms: {
              safe: [
                { en: 'quietly evocative narrative atmosphere with poetic imaginative depth', zh: '安静引人的叙事氛围，带有诗意的想象深度' },
                { en: 'mood that draws the viewer in with unspoken story potential', zh: '引人入胜的情绪，蕴含无言的故事潜力' }
              ],
              full: [
                { en: 'quietly evocative narrative atmosphere with poetic imaginative depth', zh: '安静引人的叙事氛围，带有诗意的想象深度' },
                { en: 'mood that draws the viewer in with unspoken story potential', zh: '引人入胜的情绪，蕴含无言的故事潜力' }
              ]
            }
          }
        ]
      },
      {
        id: 'scene_core_elements',
        name: '场景核心元素',
        type: 'input',
        appliesTo: ['scene'],
        placeholder: '填入场景3-5个关键道具/元素，互相和谐，符合品牌场景逻辑。例：流木树枝画框，白色细线相框，一本翻开的书，窗边浅蓝亚麻窗帘'
      }
    ]
  },

  // ── M10 特写部位 ───────────────────────────
  {
    id: 'detail_area',
    name: '特写部位',
    appliesTo: ['detail'],
    fields: [
      {
        id: 'detail_parts',
        name: '部位分类',
        type: 'checkbox',
        appliesTo: ['detail'],
        options: [
          { value: 'collar_structure', label: '领面结构',   en: 'collar construction and three-dimensional structure' },
          { value: 'collar_edge',      label: '领口缝线',   en: 'collar edge stitching craftsmanship' },
          { value: 'collar_inner',     label: '领口翻折',   en: 'collar fold showing inner lining and construction' },
          { value: 'collar_decor',     label: '领部绣花/印花', en: 'collar embroidery or print detail' },
          { value: 'shoulder_line',    label: '肩线结构',   en: 'shoulder seam and shoulder construction' },
          { value: 'sleeve_cuff',      label: '袖口设计',   en: 'sleeve cuff detail with stitching or trim' },
          { value: 'sleeve_shape',     label: '袖型细节',   en: 'sleeve shape detail like puff sleeve or gathered sleeve' },
          { value: 'sleeve_embroidery',label: '袖口绣花',   en: 'sleeve cuff embroidery decoration' },
          { value: 'buttons_zip',      label: '纽扣/拉链',  en: 'button or zipper material and craftsmanship quality' },
          { value: 'pocket_design',    label: '口袋设计',   en: 'pocket construction detail' },
          { value: 'placket',          label: '门襟结构',   en: 'front placket opening craftsmanship' },
          { value: 'print_pattern',    label: '印花/图案',  en: 'print clarity and color accuracy' },
          { value: 'embroidery',       label: '绣花细节',   en: 'embroidery craftsmanship precision and three-dimensionality' },
          { value: 'fabric_face',      label: '面料正面肌理', en: 'fabric surface texture and weave pattern' },
          { value: 'fabric_cross',     label: '面料截面',   en: 'fabric cross-section showing thickness and layering' },
          { value: 'fabric_fold',      label: '面料折叠',   en: 'fabric in folded state showing natural drape behavior' },
          { value: 'fabric_luster',    label: '面料光泽感', en: 'fabric luster showing material quality and sheen layers' },
          { value: 'hem_finish',       label: '下摆处理',   en: 'hem finishing with rolled edge or binding' },
          { value: 'waist_design',     label: '腰部设计',   en: 'waistband or belt or gathered waist detail' },
          { value: 'side_seam',        label: '侧缝线',     en: 'side seam construction precision' },
          { value: 'label_fabric',     label: '标签面料',   en: 'label material and weave texture' },
          { value: 'label_tag',        label: '标签内容',   en: 'garment care label showing brand tag and material info' },
          { value: 'label_stitch',     label: '标签缝线',   en: 'label stitching craftsmanship precision' }
        ]
      },
      {
        id: 'detail_notes',
        name: '卖点补充描述',
        type: 'input',
        appliesTo: ['detail'],
        placeholder: '补充这个细节的核心卖点，帮助AI更准确呈现。例：珍珠贝壳天然纹理，约1.5cm直径，有自然光泽感'
      }
    ]
  },

  // ── M11 技术规格 ───────────────────────────
  {
    id: 'tech_spec',
    name: '技术规格',
    appliesTo: ['main','model','scene','detail'],
    fields: [
      {
        id: 'sharpness',
        name: '画面清晰度',
        type: 'checkbox',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'detail_sharp',  label: '细节超级清晰',     en: 'extremely sharp detail rendering, no blur' },
          { value: 'edge_sharp',    label: '边缘无模糊',       en: 'clean sharp subject edges without blur' },
          { value: 'no_noise',      label: '无噪点无颗粒感',   en: 'no digital noise or grain artifacts' },
          { value: 'detail_focus',  label: '焦点准确（细节特写图）', en: 'precise focus on the detail core area' },
          { value: 'fiber_clear',   label: '纤维级别清晰度（细节特写图）', en: 'fiber-level fabric clarity visible' }
        ]
      },
      {
        id: 'color_accuracy',
        name: '色彩还原',
        type: 'checkbox',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'accurate_color',    label: '服装色彩准确还原',   en: 'accurate garment color reproduction essential' },
          { value: 'no_white_blow',     label: '白色/浅色不过曝',   en: 'no overexposure on white or light colors' },
          { value: 'skin_natural',      label: '肤色自然真实',       en: 'natural realistic skin tone rendering' },
          { value: 'overall_harmony',   label: '整体色调和谐统一',   en: 'overall color tone harmonious and unified' },
          { value: 'allow_env_shift',   label: '允许环境带来轻微色调偏移', en: 'minor environmental color cast acceptable' }
        ]
      },
      {
        id: 'human_quality',
        name: '人物质量',
        type: 'checkbox',
        appliesTo: ['model','scene'],
        options: [
          { value: 'natural_skin',   label: '皮肤质感自然无塑料感', en: 'natural skin texture without plastic AI sheen' },
          { value: 'no_over_smooth', label: '无过度磨皮',           en: 'no excessive skin smoothing' },
          { value: 'hair_natural',   label: '头发边缘自然',         en: 'natural hair edges without hard boundaries' },
          { value: 'face_natural',   label: '五官自然和谐',         en: 'natural harmonious facial proportions' },
          { value: 'body_normal',    label: '人物比例正常',         en: 'normal natural body proportions' },
          { value: 'hand_normal',    label: '手部细节自然正常',     en: 'natural correct hand anatomy' }
        ]
      },
      {
        id: 'overall_quality',
        name: '整体后期质量',
        type: 'checkbox',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'ecom_retouch',   label: '标准电商后期质量',     en: 'standard e-commerce retouching quality' },
          { value: 'campaign_quality',label: '品牌大片级别',        en: 'campaign photography quality, seamless and flawless' },
          { value: 'no_filter',      label: '无过度滤镜',           en: 'no heavy filter processing' },
          { value: 'natural_real',   label: '自然真实感',           en: 'natural photorealistic quality, not AI-generated looking' },
          { value: 'person_bg_blend',label: '人物与背景融合自然',   en: 'natural seamless person-background integration' },
          { value: 'scene_real',     label: '场景真实感',           en: 'realistic scene rendering, correct perspective' },
          { value: 'no_over_smooth_detail',label: '无过度磨平处理', en: 'preserve real fabric texture, no over-smoothing' }
        ]
      },
      {
        id: 'strict_prohibit',
        name: '画面规范',
        type: 'checkbox',
        appliesTo: ['main','model','scene','detail'],
        options: [
          { value: 'no_watermark',  label: '无任何logo/水印',     en: 'no watermark or logo' },
          { value: 'no_text',       label: '无多余文字',           en: 'no added text in image' },
          { value: 'no_random_props',label: '场景中无不相关小物',  en: 'no irrelevant props in scene' }
        ]
      }
    ]
  }

]

// 导出
if (typeof module !== 'undefined') {
  module.exports = { IMAGE_TYPES, MODULES }
}
