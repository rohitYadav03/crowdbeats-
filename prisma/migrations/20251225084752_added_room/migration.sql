-- CreateTable
CREATE TABLE "Room" (
    "id" TEXT NOT NULL,
    "roomOwner" TEXT NOT NULL,
    "roomCode" TEXT NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,

    CONSTRAINT "Room_pkey" PRIMARY KEY ("id")
);

-- AddForeignKey
ALTER TABLE "Room" ADD CONSTRAINT "Room_roomOwner_fkey" FOREIGN KEY ("roomOwner") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
