# Create transparent crops from the supplied illustration sheets. Original sheets stay untouched.
Add-Type -AssemblyName System.Drawing

Add-Type -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;
using System.IO;
using System.Collections.Generic;

public static class SuppliedArtCropper {
    static bool IsPaper(Color c) {
        int hi = Math.Max(c.R, Math.Max(c.G, c.B));
        int lo = Math.Min(c.R, Math.Min(c.G, c.B));
        return c.R > 205 && c.G > 202 && c.B > 194 && hi - lo < 25;
    }
    static void ClearConnectedPaper(Bitmap bmp) {
        int w=bmp.Width, h=bmp.Height, n=w*h;
        var seen=new bool[n]; var q=new int[n]; int head=0, tail=0;
        Action<int> add = i => { if (!seen[i] && IsPaper(bmp.GetPixel(i%w,i/w))) { seen[i]=true; q[tail++]=i; } };
        for(int x=0;x<w;x++){add(x);add((h-1)*w+x);} for(int y=0;y<h;y++){add(y*w);add(y*w+w-1);}
        while(head<tail){int i=q[head++],x=i%w,y=i/w;
            if(x>0)add(i-1); if(x+1<w)add(i+1); if(y>0)add(i-w); if(y+1<h)add(i+w);
        }
        for(int i=0;i<n;i++) if(seen[i]) { int x=i%w,y=i/w; Color c=bmp.GetPixel(x,y); bmp.SetPixel(x,y,Color.FromArgb(0,c.R,c.G,c.B)); }
    }
    public static void Crop(string source,string dest,int x,int y,int width,int height,bool removePaper) {
        using(var original=new Bitmap(source))
        using(var crop=original.Clone(new Rectangle(x,y,width,height),PixelFormat.Format32bppArgb)) {
            if(removePaper) ClearConnectedPaper(crop);
            Directory.CreateDirectory(Path.GetDirectoryName(dest));
            crop.Save(dest,ImageFormat.Png);
        }
    }
}
'@ -ReferencedAssemblies 'System.Drawing.dll','System.Core.dll' -ErrorAction Stop

$assets = Join-Path $PSScriptRoot '..\assets'
$itemsOut = Join-Path $assets 'items'
$cropList = @(
  # name | file | sheet | x | y | width | height
  @('Onion skin','onion-skin.png','green-bin-items.png',70,178,165,148),
  @('Potato peel','potato-peel.png','green-bin-items.png',306,176,206,152),
  @('Watermelon rind','watermelon-rind.png','green-bin-items.png',580,174,235,166),
  @('Chicken & bone','chicken-bone.png','green-bin-items.png',855,232,222,70),
  @('Eggshell','eggshell.png','green-bin-items.png',1127,190,197,104),
  @('Tea leaves / tea bag','tea-leaves.png','green-bin-items.png',91,365,197,128),
  @('Coffee grounds','coffee-grounds.png','green-bin-items.png',370,390,173,100),
  @('Dead flower','dead-flower.png','green-bin-items.png',565,374,168,115),
  @('Grass clippings','grass-clippings.png','green-bin-items.png',820,395,225,96),
  @('Sawdust','sawdust.png','green-bin-items.png',1145,380,190,100),
  @('Soiled paper napkin','soiled-napkin.png','green-bin-items.png',274,570,208,107),
  @('Banana peel','banana-peel.png','green-bin-items.png',506,562,204,128),
  @('Apple core','apple-core.png','green-bin-items.png',746,568,187,110),
  @('Food waste','food-waste.png','green-bin-items.png',970,516,235,188),
  @('Leaves','leaves.png','green-bin-items.png',1208,557,168,124),

  @('Shampoo bottle','shampoo-bottle.png','blue-bin-items.png',92,170,130,158),
  @('Detergent bottle','detergent-bottle.png','blue-bin-items.png',319,170,155,165),
  @('Food jar','food-jar.png','blue-bin-items.png',580,222,117,126),
  @('Milk pouch','milk-pouch.png','blue-bin-items.png',904,201,125,145),
  @('Bubble wrap','bubble-wrap.png','blue-bin-items.png',1162,177,147,135),
  @('Broken plastic toy','plastic-toy.png','blue-bin-items.png',112,410,170,95),
  @('Old bucket','old-bucket.png','blue-bin-items.png',400,408,140,107),
  @('Plastic pen','plastic-pen.png','blue-bin-items.png',848,382,160,116),
  @('Plastic cup','plastic-cup.png','blue-bin-items.png',318,580,126,100),
  @('Bottle cap','bottle-cap.png','blue-bin-items.png',560,617,126,76),
  @('Plastic water bottle','plastic-water.png','blue-bin-items.png',785,535,112,147),
  @('Plastic carry bag','carry-bag.png','blue-bin-items.png',996,528,165,150),
  @('Snack packet','snack-packet.png','blue-bin-items.png',1212,541,155,143),
  @('Bubble wrap sheet','bubble-wrap-sheet.png','blue-bin-items.png',64,601,210,161),

  @('Phone battery','phone-battery.png','yellow-bin-items.png',100,188,132,148),
  @('Broken charger','broken-charger.png','yellow-bin-items.png',305,270,224,80),
  @('Old earphones','earphones.png','yellow-bin-items.png',618,216,159,120),
  @('LED bulb','led-bulb.png','yellow-bin-items.png',925,207,140,108),
  @('Mosquito repellent refill','repellent-refill.png','yellow-bin-items.png',1162,192,182,139),
  @('Circuit board','circuit-board.png','yellow-bin-items.png',87,391,195,119),
  @('Tangled cables','tangled-cables.png','yellow-bin-items.png',375,390,185,124),
  @('CFL bulb','cfl-bulb.png','yellow-bin-items.png',631,404,135,123),
  @('Empty paint can','paint-can.png','yellow-bin-items.png',900,381,145,122),
  @('Mosquito repellent coil','repellent-coil.png','yellow-bin-items.png',1170,342,177,133),
  @('AA/AAA battery','aa-battery.png','yellow-bin-items.png',565,575,128,112),
  @('Tube light','tube-light.png','yellow-bin-items.png',758,535,187,160),
  @('Expired medicine','medicine.png','yellow-bin-items.png',997,568,137,120),
  @('Pill blister pack','pill-blister.png','yellow-bin-items.png',1170,565,195,115),

  @('Jam jar','jam-jar.png','red-white-bin-items.png',86,202,137,141),
  @('Juice bottle','juice-bottle.png','red-white-bin-items.png',253,178,105,235),
  @('Broken mirror','broken-mirror.png','red-white-bin-items.png',383,216,181,106),
  @('Broken glass','broken-glass.png','red-white-bin-items.png',596,198,181,124),
  @('Soda can','soda-can.png','red-white-bin-items.png',795,224,111,130),
  @('Tin can','tin-can.png','red-white-bin-items.png',912,221,112,131),
  @('Deodorant spray','deodorant-spray.png','red-white-bin-items.png',1037,181,145,188),
  @('Aerosol spray can','spray-can.png','red-white-bin-items.png',1202,207,163,169),
  @('Metal can','metal-can.png','red-white-bin-items.png',82,418,164,92),
  @('Clean aluminum foil','aluminum-foil.png','red-white-bin-items.png',399,443,159,66),
  @('Foil scrap','foil-scrap.png','red-white-bin-items.png',630,457,151,105),
  @('Rusted nails','rusted-nails.png','red-white-bin-items.png',83,578,188,110),
  @('Keys','keys.png','red-white-bin-items.png',307,575,152,110),
  @('Small pot','small-pot.png','red-white-bin-items.png',523,578,192,105),
  @('Aluminum pot','aluminum-pot.png','red-white-bin-items.png',742,570,235,115),
  @('Glass bottle','glass-bottle.png','red-white-bin-items.png',1014,515,115,165),
  @('Saucepan','saucepan.png','red-white-bin-items.png',1146,576,230,107)
)

foreach ($entry in $cropList) {
    $src = Join-Path $assets $entry[2]
    $dest = Join-Path $itemsOut $entry[1]
    [SuppliedArtCropper]::Crop($src,$dest,[int]$entry[3],[int]$entry[4],[int]$entry[5],[int]$entry[6],$true)
}

# The opening page uses just the supplied portrait. Remove its paper background.
[SuppliedArtCropper]::Crop((Join-Path $assets 'unni-kuttan.png'),(Join-Path $assets 'unni-kuttan-cutout.png'),58,38,704,1338,$true)

# Use the four real illustrated bins as one bottom row. The crop excludes Unni and the poster header.
[SuppliedArtCropper]::Crop((Join-Path $assets 'bins-overview.png'),(Join-Path $assets 'game-bin-row.png'),340,340,1036,340,$true)

"Created $($cropList.Count) illustrated object crops, the boy cutout, and the bin row."
